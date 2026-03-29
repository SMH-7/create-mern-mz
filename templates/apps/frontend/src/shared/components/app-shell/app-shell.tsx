import { Outlet } from "react-router-dom";
import {
  StyledAppShellWrapper,
  StyledAppShellBody,
  StyledAppShellContent,
} from "@frontend/shared/components/app-shell/app-shell.styles";
import { TopBar } from "@frontend/shared/components/top-bar/top-bar";
import { SidePanel } from "@frontend/shared/components/side-panel/side-panel";
import { BottomBar } from "@frontend/shared/components/bottom-bar/bottom-bar";

const AppShell = () => (
  <StyledAppShellWrapper>
    <TopBar />
    <StyledAppShellBody>
      <SidePanel />
      <StyledAppShellContent>
        <Outlet />
      </StyledAppShellContent>
    </StyledAppShellBody>
    <BottomBar />
  </StyledAppShellWrapper>
);

export { AppShell };
