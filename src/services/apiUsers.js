import supabase from "./supabase";
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseBuketsUrl = import.meta.env.VITE_SUPABASE_PUKETS_URL;

const USERS_FUNCTION = "manage-users";

async function invokeManageUsers(body) {
  const { data, error } = await supabase.functions.invoke(USERS_FUNCTION, {
    body,
  });

  if (error) {
    // Edge Functions may return a useful message in the response body.
    let message = error.message || "Could not complete the users request.";
    try {
      const response = error.context;
      if (response && typeof response.clone === "function") {
        const responseBody = await response.clone().json();
        message = responseBody?.error || responseBody?.message || message;
      }
    } catch {
      // Keep the SDK error message when the response is not JSON.
    }

    throw new Error(message);
  }

  if (data?.error) {
    throw new Error(data.error);
  }

  return data;
}

function mapUser(user) {
  return {
    id: user.id,
    email: user.email ?? "",
    fullName: user.user_metadata?.full_name ?? user.full_name ?? "",
    avatarUrl: user.user_metadata?.avatar_url ?? user.avatar_url ?? "",
    role: user.app_metadata?.role ?? user.role ?? "user",
    createdAt: user.created_at ?? null,
    lastSignInAt: user.last_sign_in_at ?? null,
  };
}

export async function getUsers() {
  const data = await invokeManageUsers({ action: "list" });
  const users = Array.isArray(data) ? data : data?.users ?? data?.data;

  if (!Array.isArray(users)) {
    throw new Error("The users function returned an unexpected response.");
  }

  return users.map(mapUser);
}

export async function inviteUser({ fullName, email, isAdmin = false }) {
  const data = await invokeManageUsers({
    action: "invite",
    fullName: fullName.trim(),
    email: email.trim().toLowerCase(),
    role: isAdmin ? "admin" : "user",
  });

  return data?.user ? mapUser(data.user) : data;
}

export async function deleteUser(userId) {
  if (!userId) throw new Error("A user ID is required to delete a user.");

  return invokeManageUsers({ action: "delete", userId });
}

export async function updateUserData({ fullName, avatar }) {
  const cleanedFullName =
    typeof fullName === "string" ? fullName.trim() : fullName;

  const { data, error } = await supabase.auth.updateUser({
    data: { full_name: cleanedFullName },
  });

  if (error) {
    throw new Error("Failed to update user data");
  }

  if (!avatar) return data;

  const fileName = `avatar-${data.user.id}-${Math.random()}`;
  const { error: storageError } = await supabase.storage
    .from("avatars")
    .upload(fileName, avatar);

  if (storageError) {
    throw new Error("Failed to upload user avatar");
  }

  const { data: updatedUser, error: updateAvatarError } =
    await supabase.auth.updateUser({
      data: {
        avatar_url: `${supabaseUrl}/${supabaseBuketsUrl}/avatars/${fileName}`,
      },
    });

  if (updateAvatarError) {
    throw new Error("Failed to update user avatar");
  }

  return updatedUser;
}

export async function updateUserPassword(password) {
  const { data, error } = await supabase.auth.updateUser({ password });

  if (error) {
    throw new Error(error.message || "Failed to update password");
  }

  return data;
}
