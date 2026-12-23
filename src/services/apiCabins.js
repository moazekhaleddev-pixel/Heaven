import supabase from "./supabase";
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseBuketsUrl = import.meta.env.VITE_SUPABASE_PUKETS_URL;
async function addCabinImage(imageName, image) {
  return await supabase.storage.from("cabins_images").upload(imageName, image);
}

async function deleteCabinImage(oldImageName) {
  return await supabase.storage.from("cabins_images").remove([oldImageName]);
}

export async function getCabins() {
  const { data, error } = await supabase.from("cabins").select("*");
  if (error) {
    throw new Error(`Something went wrong try to refresh the page`);
  }
  return data;
}

export async function deleteCabin(id) {
  const { data, error } = await supabase
    .from("cabins")
    .delete()
    .eq("id", id)
    .select();
  const imageName = data?.[0]?.imge_url?.split("/").pop();
  if (error) {
    if(error.code === "23503") throw new Error("Delete failed: Cabin has bookings.")
    throw new Error("Error deleting the cabin");
  }
  try {
    await deleteCabinImage(imageName);
  } catch (error) {
    console.log(error.message);
  }
}
export async function createCabin(newCabin) {
  const { image, ...cabinData } = newCabin;
  const hasImage = Boolean(image);
  const hasImageUrl = typeof image === "string";
  let imagePath = null;
  let imageName = null;
  if (hasImage) {
    if (hasImageUrl) {
      imagePath = image;
    } else {
      imageName = `${Math.random()}-${image.name}`.replaceAll("/", "");
      imagePath = `${supabaseUrl}/${supabaseBuketsUrl}/cabins_images/${imageName}`;
    }
  }

  if (hasImage && !hasImageUrl) {
    const { error: storageError } = await addCabinImage(imageName, image);
    if (storageError) {
      throw new Error("Error uploading the img");
    }
  }

  const { data, error } = await supabase
    .from("cabins")
    .insert([{ ...cabinData, image_url: imagePath }])
    .select();

  if (error) {
    console.error(error);
    try {
      if (hasImage && !hasImageUrl) {
        await deleteCabinImage(imageName);
      }
    } catch (error) {
      console.error(error.message);
    }
    throw new Error("Error creating a cabin");
  }

  return data;
}

export async function editCabin(newCabinData, cabinId, oldImageName) {
  const { image, ...cabinData } = newCabinData;
  const hasImage = Boolean(image);
  const hasImageUrl = typeof image === "string";
  let imageName = null;
  let imagePath = null;
  if (hasImage) {
    if (hasImageUrl) {
      imagePath = image;
    } else {
      imageName = `${Math.random()}-${image.name}`.replaceAll("/", "");
      imagePath = `${supabaseUrl}/${supabaseBuketsUrl}/cabins_images/${imageName}`;
    }
  }
  if (image && !hasImageUrl) {
    const { error: storageError } = await addCabinImage(imageName, image);
    if (storageError) throw new Error("Failed to upload the cabin image");
  }
  const { data, error } = await supabase
    .from("cabins")
    .update({ ...cabinData, image_url: imagePath })
    .eq("id", cabinId)
    .select();
  if (error) {
    if (hasImage && !hasImageUrl) {
      try {
        await deleteCabinImage(imageName);
      } catch (error) {
        console.error(error.message);
      }
    }
    throw new Error("Faild to update this cabin");
  }
  if (hasImage && !hasImageUrl && oldImageName) {
    try {
      const { error: deletionError } = await deleteCabinImage(oldImageName);
      if (deletionError) console.error(deletionError);
    } catch (error) {
      console.error(error.message);
    }
  }
  return data;
}
