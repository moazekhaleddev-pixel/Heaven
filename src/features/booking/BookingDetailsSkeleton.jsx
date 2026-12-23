import styled from "styled-components";

// 1. الحاوية الأساسية (واخدة width: 100% عشان تفرد في الشاشة)
const LayoutContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 35rem;
  gap: 3.2rem;
  align-items: start;
  width: 100%;

  @media (max-width: 768px) {
    display: flex;
    flex-direction: column;
    gap: 2.4rem;
  }
`;

// 2. العمود الشمال 
const LeftColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
  width: 100%; 
`;

// 3. العمود اليمين (ده اللي هيحل مشكلة الفاتورة المفعوصة)
const RightColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
  width: 100%;
`;

// 4. كارد السكيلتون
const SkeletonCard = styled.div`
  background-color: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  padding: 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 1.6rem;
  width: 100%;
`;

// 5. العنصر الأساسي للأنيميشن
const SkeletonElement = styled.div`
  width: ${(props) => props.width || "100%"};
  height: ${(props) => props.height || "2.4rem"};
  margin-top: ${(props) => props.mt || "0"};
  margin-bottom: ${(props) => props.mb || "0"};
  border-radius: var(--radius-sm);
  
  background: linear-gradient(
    90deg,
    var(--skeleton-base) 0%,
    var(--skeleton-highlight) 50%,
    var(--skeleton-base) 100%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite linear;
`;

export default function BookingDetailsSkeleton() {
  return (
    <LayoutContainer>
      <LeftColumn>
        <SkeletonCard>
          <SkeletonElement width="30%" height="2rem" mb="1rem" />
          <SkeletonElement width="80%" height="3.5rem" />
          <SkeletonElement width="50%" height="2rem" />
        </SkeletonCard>
        <SkeletonCard>
          <SkeletonElement width="25%" height="2rem" mb="1rem" />
          <SkeletonElement width="60%" height="2.4rem" />
          <SkeletonElement width="40%" height="1.6rem" />
        </SkeletonCard>
        <SkeletonCard>
          <SkeletonElement width="35%" height="2rem" mb="1rem" />
          <SkeletonElement width="50%" height="2rem" />
          <SkeletonElement width="90%" height="6rem" mt="1rem" />
        </SkeletonCard>
        <SkeletonCard>
          <SkeletonElement width="40%" height="2rem" mb="1rem" />
          <div style={{ display: "flex", gap: "2rem" }}>
            <SkeletonElement width="100%" height="5rem" />
            <SkeletonElement width="100%" height="5rem" />
          </div>
        </SkeletonCard>
      </LeftColumn>

      <RightColumn>
        <SkeletonCard>
          <SkeletonElement width="60%" height="2rem" mb="2rem" />
          
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "1rem" }}>
            <SkeletonElement width="35%" height="1.6rem" />
            <SkeletonElement width="25%" height="1.6rem" />
          </div>
          
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <SkeletonElement width="45%" height="1.6rem" />
            <SkeletonElement width="25%" height="1.6rem" />
          </div>
          
          
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <SkeletonElement width="40%" height="2.5rem" />
            <SkeletonElement width="30%" height="2.5rem" />
          </div>
        </SkeletonCard>
      </RightColumn>
    </LayoutContainer>
  );
}