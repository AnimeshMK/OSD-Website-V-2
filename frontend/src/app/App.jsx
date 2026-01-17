import Layout from "./Layout";
import BootAnimation from "../boot/BootAnimation";
import useBootState from "../boot/useBootState";

export default function App() {
  const { bootDone, finishBoot } = useBootState();

  if (!bootDone) {
    return <BootAnimation onFinish={finishBoot} />;
  }

  return <Layout />;
}
