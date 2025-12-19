import React from "react";
import styled from "styled-components";
import LogoRound from "../Svg/Icons/LogoRound";
import Text from "../Text/Text";
import Skeleton from "../Skeleton/Skeleton";
import { Colors } from "../../theme";

export interface Props {
  color?: keyof Colors;
  cakePriceUsd?: number;
  showSkeleton?: boolean;
}

const PriceLink = styled.a`
  display: flex;
  align-items: center;
  svg {
    transition: transform 0.3s;
  }
  :hover {
    svg {
      transform: scale(1.2);
    }
  }
`;

const CakePrice: React.FC<Props> = ({ cakePriceUsd, color = "textSubtle", showSkeleton = true }) => {
  return cakePriceUsd ? (
    <PriceLink href="https://www.dextools.io/app/en/bnb/pair-explorer/0x445a0e887e892f88b55886331cdc310ea4c8fb1d?t=1766068035226" target="_blank" rel="noopener noreferrer">
      <LogoRound width="24px" mr="8px" />
      <Text color={color} bold>{`$${new Intl.NumberFormat("en-US", { maximumSignificantDigits: 4 }).format(Number(cakePriceUsd))}`}</Text>
    </PriceLink>
  ) : showSkeleton ? (
    <Skeleton width={80} height={24} />
  ) : null;
};

export default React.memo(CakePrice);
