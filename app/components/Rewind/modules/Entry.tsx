import Queue from "../../Queue/modules/Queue";
import Backdrop from "./Backdrop";
import Sky from "./Sky";
import Type from "./Type";

export default function Entry() {
  return (
    <div className="flex relative w-full min-h-screen flex-col items-center justify-start bg-background">
      <Sky />
      <div className="flex relative w-full h-screen flex-col items-center justify-center overflow-hidden">
        <Backdrop />
        <div className="flex absolute inset-0 w-full h-full pointer-events-none vignette" />
        <Type />
      </div>
      <Queue />
      <div className="flex fixed inset-0 w-full h-full pointer-events-none z-20 scan" />
    </div>
  );
}
