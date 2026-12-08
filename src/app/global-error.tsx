"use client"


import { ReactElement } from "react";

import Image from "next/image";

import errorImage from "@/assets/illustrations/error.svg";

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

const GlobalError = ({error,reset}:Props):ReactElement => {
  return (
    <div>
        <div>
            <div>بدبخت شدیم!</div>
        <h1>یک خطای غیرمنتظره رخ داده است.</h1>
        <p>با عرض پوزش، لطفاً با تیم پشتیبانی تماس بگیرید.</p>
        
        </div>
        <div>
            <Image src={errorImage} alt="" />
        </div>
        <div>
            <button onClick={reset}>
                تلاش مجدد
            </button>
        </div>
        <div>
            <details>
                <summary>لاگ خطا</summary>
                <pre dir="ltr">{error.stack}</pre>
            </details>
        </div>
    </div>
  )
}
export default GlobalError