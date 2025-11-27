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
                    <div className="container bg-blue-200 p-4">
                        <div className="@container xl:max-w-[960px]">test 1</div>
                    </div>
                    <div className="wrapper [container-type:inline-size] mx-auto border p-4">
                        <div className="bg-red-200 md:bg-green-200 p-6 text-white">Test container query 2</div>
                    </div>
                    <div className="bg-red-200 @md:bg-green-400 p-4 text-white">Test container query 3</div>

                    <div className="@md:bg-green-200 bg-red-500">Test container query 4</div>

                    <div className='flex flex-col'>Some content 1</div>
                </div>
        </div>
    );
}