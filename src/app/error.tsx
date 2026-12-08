
"use client";

import { ReactElement } from "react";
import Image from "next/image";

import errorImage from "@/assets/illustrations/error.svg";

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

const GlobalError = ({ error, reset }: Props): ReactElement => {
  return (
    <div className="grid min-h-full grid-cols-[repeat(2,minmax(0,auto))] [grid-template-areas:'writings_visuals'_'actions_actions'_'trace_trace'] place-content-center gap-x-16 gap-y-4">

      {/* متن خطا */}
      <div className="[grid-area:writings]">
        <div className="text-3xl font-bold">بدبخت شدیم!</div>

        <h1 className="mb-4 text-xl font-semibold">
          یک خطای غیرمنتظره رخ داده است.
        </h1>

        <p>
          با عرض پوزش، لطفاً با تیم پشتیبانی تماس بگیرید.
        </p>
      </div>

      {/* تصویر خطا */}
      <div className="[grid-area:visuals]">
        <Image src={errorImage} alt="" />
      </div>

      {/* دکمه تلاش مجدد */}
      <div className="[grid-area:actions] col-span-full">
        <button onClick={reset}>
          تلاش مجدد
        </button>
      </div>

      {/* جزئیات خطا */}
      <div className="[grid-area:trace] mt-8 min-w-full w-0">
        <details>
          <summary className="cursor-pointer">
            لاگ خطا
          </summary>

          <pre
            dir="ltr"
            className="max-h-48 overflow-auto"
          >
            {error.stack}
          </pre>
        </details>
      </div>

    </div>
  );
};

export default GlobalError;
