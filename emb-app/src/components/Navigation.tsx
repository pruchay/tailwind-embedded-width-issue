import classNames from "classnames";

export const Navigation = ({isEmbeddedMode}: {isEmbeddedMode: boolean}) => {
    return (
        <div
            className={classNames(
                "bottom-0 left-0 right-0 z-[2] mx-auto grid w-full grid-cols-2 grid-rows-2 content-center justify-center overflow-hidden @xl:mt-[10px] @xl:flex @xl:max-w-[960px] @xl:gap-[20px] @xl:rounded-lg @xl:p-[12px]",
                {
                    "fixed @xl:mt-[10px]": !isEmbeddedMode,
                    sticky: isEmbeddedMode,
                },
            )}
        >
            <button
                className={classNames(
                    "transition-all-300 w-full cursor-pointer rounded-none p-0 @xl:h-[50px] @xl:w-[90px] @xl:rounded-lg",
                    "border-gray-700 text-gray-500 border-0 border-y-[1px] border-r-[1px] bg-white @xl:border-[1px]",
                    "disabled:bg-gray-400 disabled:text-gray-400 disabled:cursor-not-allowed disabled:opacity-100",
                    "disabled:border-gray-400 bg-opacity-80 backdrop-blur-sm",
                    "focus-visible:outline-2 focus-visible:outline-primary-main disabled:focus-visible:outline-none",
                )}
                type="button"
            >
                <span className="sr-only">Prev</span>
                {"<--"}
            </button>

            <div className="font-design border-gray-700 relative col-span-2 row-start-2 flex items-center justify-center overflow-hidden bg-white bg-opacity-80 !py-0 text-center !text-[14px] backdrop-blur-sm @xl:h-[50px] @xl:w-[calc(100%-220px)] @xl:rounded-lg @xl:border-[1px]">
        <span
            className={classNames("block overflow-hidden text-ellipsis text-nowrap text-blue-500", {
                "max-w-[calc(100%-60px)]": true,
            })}
        >
          Some text
        </span>
            </div>

            <button
                className={classNames(
                    "transition-all-300 w-full cursor-pointer rounded-none p-0 @xl:h-[50px] @xl:w-[90px] @xl:rounded-lg",
                    "border-gray-700 text-gray-500 border-0 border-y-[1px] border-r-[1px] bg-white @xl:border-[1px]",
                    "disabled:bg-gray-400 disabled:text-gray-400 disabled:cursor-not-allowed disabled:opacity-100",
                    "disabled:border-gray-400 bg-opacity-80 backdrop-blur-sm",
                    "focus-visible:outline-2 focus-visible:outline-primary-main disabled:focus-visible:outline-none",
                )}
                type="button"
            >
                {"-->"}
                <span className="sr-only">Next</span>
            </button>
        </div>
    );
}