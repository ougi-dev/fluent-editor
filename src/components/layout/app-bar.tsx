import AppMenubar from "./menu-bar";
import WindowCommands from "../window-commands";

const AppBar = () => {
  return (
    <header className="flex justify-between items-center">
      <AppMenubar />
      <WindowCommands />
    </header>
  );
};
export default AppBar;
