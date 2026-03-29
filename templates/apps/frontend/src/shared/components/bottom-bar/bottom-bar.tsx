import {
  StyledBottomBarContainer,
  StyledBottomBarText,
} from "@frontend/shared/components/bottom-bar/bottom-bar.styles";
import { useCommonTexts } from "@frontend/shared/i18n/hooks";

const BottomBar = () => {
  const commonTexts = useCommonTexts();

  return (
    <StyledBottomBarContainer>
      <StyledBottomBarText>{commonTexts.footerCopyright}</StyledBottomBarText>
    </StyledBottomBarContainer>
  );
};

export { BottomBar };
