import classNames from "classnames";

export const Preview = ({isEmbeddedMode}: {isEmbeddedMode: boolean}) => {
    return (
        <div
            className={classNames(
                "z-1 relative flex h-full w-full max-w-[960px] justify-center overflow-auto px-[20px] pt-[40px] pb-[35px]",
                {
                    "h-full flex-1": isEmbeddedMode,
                    "min-h-svh": !isEmbeddedMode,
                },
            )}
        >
                <div
                    className={classNames("h-full w-full self-center")}
                >
                    <div className='flex flex-col'>Some content</div>
                </div>
        </div>
    );
}