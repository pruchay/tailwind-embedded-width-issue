import classNames from "classnames";
import {Preview} from "./Preview.tsx";
import {Navigation} from "./Navigation.tsx";

export const Home = ({
 height,
 width,
    isEmbeddedMode = false,
}: {
    height?: string;
    width?: string;
    isEmbeddedMode?: boolean
}) => {
    console.log('isEmbeddedMode', isEmbeddedMode)

    return <div className="@container relative" style={{ height, width,  containerType: "inline-size", }}>
        <div
            className={
                classNames("bg-blue-400 flex flex-col items-center bg-cover bg-center bg-no-repeat", {
                    "embedded-mode h-full w-full flex-1": isEmbeddedMode,
                    "min-h-[100vh] w-svw": !isEmbeddedMode,
                })
            }
        >
            <Preview isEmbeddedMode={isEmbeddedMode}/>
            <Navigation isEmbeddedMode={isEmbeddedMode} />
        </div>
    </div>
}