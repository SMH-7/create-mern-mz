import { Routes, Route } from "react-router-dom";
import { AppShell } from "@frontend/shared/components/app-shell/app-shell";
import { WeatherPage } from "@frontend/modules/weather/weather.page";
import { routes } from "@frontend/shared/constants/routes.constants";

const AppRoutes = () => (
  <Routes>
    <Route element={<AppShell />}>
      <Route path={routes.home} element={<WeatherPage />} />
    </Route>
  </Routes>
);

export { AppRoutes };
