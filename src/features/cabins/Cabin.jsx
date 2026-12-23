import styled from "styled-components";
import { formatCurrency } from "../../utils/helpers";
import { Pen, Trash, Trees, Users } from "lucide-react";
import { useState } from "react";
import ImageSkeleton from "./ImgSkeleton";
import Heading from "../../ui/Heading";
import Text from "../../ui/Text";
import StyledMenuBtn from "../../ui/StyledMenuBtn";
import Modal from "../../ui/Modal";
import Menus from "../../ui/Menus";
import Menu from "../../ui/Menu";
import Btn from "../../ui/Btn";
import Form from "../cabins/Form";
import CabinConfirmation from "./DeleteCabin";
import DuplicateCabin from "./DuplicateCabin";

const StyledCabin = styled.div`
  position: relative;
  border: var(--border);
  border-radius: var(--radius-lg);
  background-color: var(--bg-surface);
  box-shadow: var(--shadow-sm);
  overflow: hidden;

  display: flex;
  flex-direction: column;
  height: 100%;
  transition: transform var(--duration-fast) var(--ease-standard);

  &:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-md);
    border-color: var(--brand-hover);
  }
`;

const StyledImgContainer = styled.div`
  width: 100%;
  height: 18rem;
  position: relative;
  overflow: hidden;
  background-color: var(--bg-surface-2);
  ${({ $noImg }) =>
    !$noImg &&
    `
    display: flex;
    align-items: center;
    justify-content: center;
  `}
`;

const StyledImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  ${({ $loading }) => $loading && `display:none`}
`;

const StyledCapacityBadge = styled.span`
  position: absolute;
  bottom: var(--space-2);
  right: var(--space-2);
  display: flex;
  align-items: center;
  gap: var(--space-1);
  padding: 0.4rem 0.8rem;
  border-radius: var(--radius-full);
  background-color: var(--bg-overlay);
  backdrop-filter: blur(4px);
  color: white;
  font-weight: var(--weight-medium);
  font-size: var(--text-sm);
`;

const StyledDiscountBadge = styled.span`
  position: absolute;
  top: var(--space-2);
  left: var(--space-2);
  padding: 0.3rem 0.6rem;
  border-radius: var(--radius-sm);
  background-color: var(--sale);
  color: var(--on-sale);
  font-size: var(--text-sm);
  font-weight: var(--weight-bold);
`;

const StyledInfo = styled.div`
  padding: var(--space-5);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  flex: 1;
`;

const StyledPrice = styled.div`
  margin-top: auto;
  display: flex;
  align-items: baseline;
  gap: var(--space-1);
  color: var(--text-primary);
  font-size: var(--text-xl);
  font-weight: var(--weight-bold);

  & span.unit {
    font-size: var(--text-md);
    color: var(--text-muted);
    font-weight: var(--weight-regular);
  }

  & span.original {
    font-size: var(--text-md);
    color: var(--text-disabled);
    text-decoration: line-through;
    margin-left: auto;
  }
`;

export default function Cabin({ cabin }) {
  const [isImageLoading, setIsImageLoading] = useState(true);
  const {
    id: cabinId,
    name,
    max_capacity: maxCapacity,
    regular_price: regularPrice,
    discount,
    description,
    image_url: url,
  } = cabin;
  const hasDiscount = discount > 0;
  const finalPrice = hasDiscount
    ? regularPrice - regularPrice * (discount / 100)
    : regularPrice;

  return (
    <StyledCabin>
      <StyledImgContainer $noImg={!!url}>
        {url ? (
          <>
            {isImageLoading && <ImageSkeleton />}
            <StyledImg
              onLoad={() => setIsImageLoading(false)}
              src={url}
              alt={name}
              $loading={isImageLoading}
            />
          </>
        ) : (
          <Trees />
        )}
        {hasDiscount && (
          <StyledDiscountBadge>{discount}% off</StyledDiscountBadge>
        )}
        <StyledCapacityBadge>
          <Users size={13} />
          Up to {maxCapacity} guests
        </StyledCapacityBadge>
      </StyledImgContainer>

      <StyledInfo>
        <Heading as="h2">{name}</Heading>
        <Text lineClamp={2}>{description}</Text>

        <StyledPrice>
          {formatCurrency(finalPrice)}
          <span className="unit">/night</span>
          {hasDiscount && (
            <span className="original">{formatCurrency(regularPrice)}</span>
          )}
        </StyledPrice>
        <Menus.Toggle id={cabinId}>
          <StyledMenuBtn
            style={{
              position: "absolute",
              top: "10px",
              right: "10px",
            }}
          />
        </Menus.Toggle>
        <Modal>
          <Menus.Menu id={cabinId}>
            <Menu>
              <Modal.Open opens="edit">
                <Menus.Button>
                  <Btn
                    variant="secoundary"
                    bgColor="var(--bg-surface)"
                    withBorder={false}
                    bgHover="var(--bg-surface-2)"
                    width="100%"
                    align="flex-start"
                  >
                    <Pen size={13} /> Edit
                  </Btn>
                </Menus.Button>
              </Modal.Open>
              <Menus.Button>
                <DuplicateCabin cabin={cabin} />
              </Menus.Button>
              <span
                style={{
                  width: "100%",
                  height: "1px",
                  backgroundColor: "var(--border-default)",
                }}
              ></span>
              <Modal.Open opens="delete">
                <Menus.Button >
                  <Btn
                    align="flex-start"
                    variant="secoundary"
                    bgColor="var(--bg-surface)"
                    withBorder={false}
                    bgHover="var(--danger-soft)"
                    width="100%"
                    color="var(--danger)"
                  >
                    <Trash size={13} /> Delete
                  </Btn>
                </Menus.Button>
              </Modal.Open>
            </Menu>
          </Menus.Menu>
          <Modal.Window name="edit">
            <Form type="edit" cabinId={cabinId} />
          </Modal.Window>
          <Modal.Window name="delete">
            <CabinConfirmation cabinId={cabinId} />
          </Modal.Window>
        </Modal>
      </StyledInfo>
    </StyledCabin>
  );
}
