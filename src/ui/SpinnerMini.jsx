import styled, { keyframes } from "styled-components";
import { Loader2 } from "lucide-react";

const rotate = keyframes`
  to {
    transform: rotate(1turn);
  }
`;

const SpinnerMini = styled(Loader2)`
  width: 1.8rem;
  height: 1.8rem;
  animation: ${rotate} 1.5s infinite linear;  
  color: currentColor; 
`;

export default SpinnerMini;