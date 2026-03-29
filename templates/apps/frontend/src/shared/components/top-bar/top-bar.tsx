import {
  StyledTopBarContainer,
  StyledTopBarTitle,
} from "@frontend/shared/components/top-bar/top-bar.styles";
import { useCommonTexts } from "@frontend/shared/i18n/hooks";

const TopBar = () => {
  const commonTexts = useCommonTexts();

  return (
    <StyledTopBarContainer>
      <StyledTopBarTitle>{commonTexts.appTitle}</StyledTopBarTitle>
    </StyledTopBarContainer>
  );
};

export { TopBar };
