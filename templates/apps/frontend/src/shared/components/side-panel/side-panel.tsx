import {
  StyledSidePanelContainer,
  StyledSidePanelLink,
} from "@frontend/shared/components/side-panel/side-panel.styles";
import { useCommonTexts } from "@frontend/shared/i18n/hooks";

const SidePanel = () => {
  const commonTexts = useCommonTexts();

  return (
    <StyledSidePanelContainer>
      <StyledSidePanelLink>{commonTexts.navHome}</StyledSidePanelLink>
    </StyledSidePanelContainer>
  );
};

export { SidePanel };
