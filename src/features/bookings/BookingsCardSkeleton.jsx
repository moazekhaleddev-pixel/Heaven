import styled from "styled-components";
import CardList from "../../ui/CardList";

const SkeletonItem = styled.div`
  width: 100%;
  height: 2.4rem;
  border-radius: var(--radius-sm);
  background-image: linear-gradient(
    90deg,
    var(--skeleton-base) 0px,
    var(--skeleton-highlight) 50%,
    var(--skeleton-base) 100%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite linear;
`;

export default function BookingsCardSkeleton() {
  const skeletons = Array.from({ length: 3 }, (_, index) => index);

  return (
    <div style={{
      marginTop:"var(--space-4)"
    }}>
      <CardList.List>
        {skeletons.map((_, index) => (
          <CardList key={index}>
            <CardList.Row>
              <SkeletonItem style={{ width: "4rem", height: "2rem" }} />
              <SkeletonItem style={{ width: "2.4rem", height: "2.4rem" }} />
            </CardList.Row>

            <CardList.Group>
              <SkeletonItem style={{ width: "12rem", height: "2rem" }} />
              <SkeletonItem style={{ width: "16rem", height: "1.6rem" }} />
            </CardList.Group>

            <CardList.Group>
              <SkeletonItem style={{ width: "14rem", height: "2rem" }} />
              <SkeletonItem style={{ width: "18rem", height: "1.6rem" }} />
            </CardList.Group>

            <CardList.Row>
              <SkeletonItem
                style={{
                  width: "9rem",
                  height: "2.4rem",
                  borderRadius: "var(--radius-full)",
                }}
              />
              <SkeletonItem style={{ width: "6rem", height: "2rem" }} />
            </CardList.Row>
          </CardList>
        ))}
      </CardList.List>
    </div>
  );
}
