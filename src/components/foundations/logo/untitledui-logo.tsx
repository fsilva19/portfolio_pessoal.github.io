"use client";

import type { SVGProps } from "react";
import { useId } from "react";
import { cx } from "@/utils/cx";

export const UntitledLogo = (props: SVGProps<SVGSVGElement>) => {
    const id = useId();

    return (
        <svg viewBox="0 0 142 38" fill="none" {...props} className={cx("h-8 w-auto", props.className)}>
            {/* ==========================================
                PARTE 1: O ÍCONE DO LOGO (OTIMIZADO/LIMPO)
               ========================================== */}
            <g filter={`url(#filter0-${id})`}>
                <g clipPath={`url(#clip0-${id})`}>
                    {/* Background principal branco do ícone */}
                    <path
                        d="M3 14.8C3 10.3196 3 8.07937 3.87195 6.36808C4.63893 4.86278 5.86278 3.63893 7.36808 2.87195C9.07937 2 11.3196 2 15.8 2H22.2C26.6804 2 28.9206 2 30.6319 2.87195C32.1372 3.63893 33.3611 4.86278 34.1281 6.36808C35 8.07937 35 10.3196 35 14.8V21.2C35 25.6804 35 27.9206 34.1281 29.6319C33.3611 31.1372 32.1372 32.3611 30.6319 33.1281C28.9206 34 26.6804 34 22.2 34H15.8C11.3196 34 9.07937 34 7.36808 33.1281C5.86278 32.3611 4.63893 31.1372 3.87195 29.6319C3 27.9206 3 25.6804 3 21.2V14.8Z"
                        fill="white"
                    />
                    {/* Gradiente sutil de fundo do ícone */}
                    <path
                        d="M3 14.8C3 10.3196 3 8.07937 3.87195 6.36808C4.63893 4.86278 5.86278 3.63893 7.36808 2.87195C9.07937 2 11.3196 2 15.8 2H22.2C26.6804 2 28.9206 2 30.6319 2.87195C32.1372 3.63893 33.3611 4.86278 34.1281 6.36808C35 8.07937 35 10.3196 35 14.8V21.2C35 25.6804 35 27.9206 34.1281 29.6319C33.3611 31.1372 32.1372 32.3611 30.6319 33.1281C28.9206 34 26.6804 34 22.2 34H15.8C11.3196 34 9.07937 34 7.36808 33.1281C5.86278 32.3611 4.63893 31.1372 3.87195 29.6319C3 27.9206 3 25.6804 3 21.2V14.8Z"
                        fill={`url(#paint0_linear-${id})`}
                        fillOpacity="0.2"
                    />
                    {/* Círculo central roxo */}
                    <g filter={`url(#filter1_dd-${id})`}>
                        <rect x="11" y="10" width="16" height="16" rx="8" fill={`url(#paint1_linear-${id})`} />
                        <rect x="11" y="10" width="16" height="16" rx="8" fill={`url(#paint2_radial-${id})`} fillOpacity="0.08" />
                        <rect x="11" y="10" width="16" height="16" rx="8" fill={`url(#paint3_radial-${id})`} fillOpacity="0.18" />
                        <rect x="11" y="10" width="16" height="16" rx="8" fill={`url(#paint4_radial-${id})`} fillOpacity="0.05" />
                        <path
                            d="M23.8 14.0414C23.8 15.3898 21.651 14.5297 19 14.5297C16.349 14.5297 14.2 15.3898 14.2 14.0414C14.2 12.693 16.349 11.6 19 11.6C21.651 11.6 23.8 12.693 23.8 14.0414Z"
                            fill={`url(#paint5_linear-${id})`}
                            fillOpacity="0.4"
                        />
                    </g>
                </g>
            </g>
            {/* Borda sutil externa */}
            <path
                d="M3.1 14.8C3.1 12.5581 3.10008 10.8828 3.20866 9.55376C3.31715 8.22593 3.53345 7.25268 3.96105 6.41348C4.71845 4.92699 5.92699 3.71845 7.41348 2.96105C8.25268 2.53345 9.22593 2.31715 10.5538 2.20866C11.8828 2.10008 13.5581 2.1 15.8 2.1H22.2C24.4419 2.1 26.1172 2.10008 27.4462 2.20866C28.7741 2.31715 29.7473 2.53345 30.5865 2.96105C32.073 3.71845 33.2816 4.92699 34.039 6.41348C34.4665 7.25268 34.6828 8.22593 34.7913 9.55376C34.8999 10.8828 34.9 12.5581 34.9 14.8V21.2C34.9 23.4419 34.8999 25.1172 34.7913 26.4462C34.6828 27.7741 34.4665 28.7473 34.039 29.5865C33.2816 31.073 32.073 32.2816 30.5865 33.039C29.7473 33.4665 28.7741 33.6828 27.4462 33.7913C26.1172 33.8999 24.4419 33.9 22.2 33.9H15.8C13.5581 33.9 11.8828 33.8999 10.5538 33.7913C9.22593 33.6828 8.25268 33.4665 7.41348 33.039C5.92699 32.2816 4.71845 31.073 3.96105 29.5865C3.53345 28.7473 3.31715 27.7741 3.20866 26.4462C3.10008 25.1172 3.1 23.4419 3.1 21.2V14.8Z"
                stroke="#000000"
                strokeOpacity="0.12"
                strokeWidth="0.2"
            />

            {/* ==========================================
                PARTE 2: VETORES DE TEXTO ("Untitled UI")
               ========================================== */}
            <path
                d="M48.8688 23.8H46V12.2H48.8688V23.8Z"
                className="fill-fg-primary"
            />
            <path
                d="M58.3377 15.68C58.3377 14.544 57.3457 13.9 55.4897 13.9C53.7937 13.9 52.3217 14.572 51.1037 15.552L51.1037 12.564C52.4197 11.962 54.0017 11.64 55.8257 11.64C59.3537 11.64 61.2717 13.096 61.2717 15.708V23.8H58.4637V22.218C57.3857 23.366 55.6717 24.08 53.9597 24.08C51.1877 24.08 49.2137 22.386 49.2137 19.824C49.2137 17.15 51.3417 15.68 54.3417 15.68H58.3377ZM58.3377 17.752H54.6777C53.2077 17.752 52.1297 18.424 52.1297 19.74C52.1297 21.14 53.2637 21.84 54.7477 21.84C56.5957 21.84 58.3377 20.678 58.3377 18.788V17.752Z"
                className="fill-fg-primary"
            />
            <path
                d="M67.7578 12.2V15.028H64.9578V12.2H67.7578ZM67.7578 23.8H64.9578V16.324H67.7578V23.8Z"
                className="fill-fg-primary"
            />
            <path
                d="M74.4941 12.2V15.028H72.4921V12.2H74.4941ZM74.4941 23.8H72.4921V16.324H74.4941V23.8Z"
                className="fill-fg-primary"
            />
            <path
                d="M84.7571 23.8H81.8883V16.324H79.6201V23.8H76.7513V12.2H79.6201V15.028H81.8883V12.2H84.7571V23.8Z"
                className="fill-fg-primary"
            />
            <path
                d="M96.2257 23.212C95.1057 23.814 93.3697 24.08 91.5637 24.08C87.8957 24.08 85.3477 21.492 85.3477 17.85C85.3477 14.182 87.9797 11.64 91.8017 11.64C94.9797 11.64 97.4017 13.544 97.4017 17.78V18.368H88.2037C88.4277 20.454 89.8417 21.854 92.0537 21.854C93.4397 21.854 94.6717 21.462 95.7077 20.846L96.2257 23.212ZM88.2317 16.324H94.5357C94.3957 14.658 93.2197 13.846 91.6897 13.846C89.9677 13.846 88.6657 14.77 88.2317 16.324Z"
                className="fill-fg-primary"
            />
            <path
                d="M106.2257 23.212C105.1057 23.814 103.3697 24.08 101.5637 24.08C97.8957 24.08 95.3477 21.492 95.3477 17.85C95.3477 14.182 97.9797 11.64 101.8017 11.64C104.9797 11.64 107.4017 13.544 107.4017 17.78V18.368H98.2037C98.4277 20.454 99.8417 21.854 102.0537 21.854C103.4397 21.854 104.6717 21.462 105.7077 20.846L106.2257 23.212ZM98.2317 16.324H104.5357C104.3957 14.658 103.2197 13.846 101.6897 13.846C99.9677 13.846 98.6657 14.77 98.2317 16.324Z"
                className="fill-fg-primary"
            />
            <path
                d="M117.2257 23.212C116.1057 23.814 114.3697 24.08 112.5637 24.08C108.8957 24.08 106.3477 21.492 106.3477 17.85C106.3477 14.182 108.9797 11.64 112.8017 11.64C115.9797 11.64 118.4017 13.544 118.4017 17.78V18.368H109.2037C109.4277 20.454 110.8417 21.854 113.0537 21.854C114.4397 21.854 115.6717 21.462 116.7077 20.846L117.2257 23.212ZM109.2317 16.324H115.5357C115.3957 14.658 114.2197 13.846 112.6897 13.846C110.9677 13.846 109.6657 14.77 109.2317 16.324Z"
                className="fill-fg-primary"
            />
            <path
                d="M129.5 23.8H126.631V12.2H129.5V23.8Z"
                className="fill-fg-primary"
            />
            <path
                d="M138.5 23.8H135.631V12.2H138.5V23.8Z"
                className="fill-fg-primary"
            />

            {/* ==========================================
                DEFS (FILTROS E GRADIENTES COMPACTADOS)
               ========================================== */}
            <defs>
                <filter id={`filter0-${id}`} x="0" y="0" width="38" height="38" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                    <feOffset dy="1" />
                    <feGaussianBlur stdDeviation="1" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0" />
                    <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow" />
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                    <feOffset dy="1" />
                    <feGaussianBlur stdDeviation="1.5" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" />
                    <feBlend mode="normal" in2="effect1_dropShadow" result="effect2_dropShadow" />
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                    <feMorphology radius="0.5" operator="erode" in="SourceAlpha" result="effect3_dropShadow" />
                    <feOffset dy="1" />
                    <feGaussianBlur stdDeviation="0.5" />
                    <feComposite in2="hardAlpha" operator="out" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.13 0" />
                    <feBlend mode="normal" in2="effect2_dropShadow" result="effect3_dropShadow" />
                    <feBlend mode="normal" in="SourceGraphic" in2="effect3_dropShadow" result="shape" />
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                    <feOffset dy="-0.5" />
                    <feGaussianBlur stdDeviation="0.25" />
                    <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" />
                    <feBlend mode="normal" in2="shape" result="effect4_innerShadow" />
                </filter>
                <filter id={`filter1_dd-${id}`} x="8" y="8" width="22" height="22" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                    <feOffset dy="1" />
                    <feGaussianBlur stdDeviation="1" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0" />
                    <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow" />
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                    <feOffset dy="1" />
                    <feGaussianBlur stdDeviation="1.5" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" />
                    <feBlend mode="normal" in2="effect1_dropShadow" result="effect2_dropShadow" />
                    <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow" result="shape" />
                </filter>
                <linearGradient id={`paint0_linear-${id}`} x1="19" y1="2" x2="19" y2="34" gradientUnits="userSpaceOnUse">
                    <stop stopColor="white" />
                    <stop offset="1" stopColor="#000000" />
                </linearGradient>
                <linearGradient id={`paint1_linear-${id}`} x1="15" y1="26" x2="23" y2="10" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#53389E" />
                    <stop offset="1" stopColor="#6941C6" />
                </linearGradient>
                <radialGradient
                    id={`paint2_radial-${id}`}
                    cx="0"
                    cy="0"
                    r="1"
                    gradientUnits="userSpaceOnUse"
                    gradientTransform="translate(19 10) rotate(90) scale(12)"
                >
                    <stop stopColor="white" stopOpacity="0" />
                    <stop offset="0.5" stopColor="white" stopOpacity="0" />
                    <stop offset="0.99" stopColor="white" />
                    <stop offset="1" stopColor="white" stopOpacity="0" />
                </radialGradient>
                <radialGradient
                    id={`paint3_radial-${id}`}
                    cx="0"
                    cy="0"
                    r="1"
                    gradientUnits="userSpaceOnUse"
                    gradientTransform="translate(19 18) rotate(90) scale(8)"
                >
                    <stop offset="0.746599" stopColor="white" stopOpacity="0" />
                    <stop offset="1" stopColor="white" />
                </radialGradient>
                <radialGradient
                    id={`paint4_radial-${id}`}
                    cx="0"
                    cy="0"
                    r="1"
                    gradientUnits="userSpaceOnUse"
                    gradientTransform="translate(19 14.6) rotate(90) scale(7)"
                >
                    <stop stopColor="white" />
                    <stop offset="1" stopColor="white" stopOpacity="0" />
                </radialGradient>
                <linearGradient id={`paint5_linear-${id}`} x1="19" y1="11.6" x2="19" y2="14.8" gradientUnits="userSpaceOnUse">
                    <stop stopColor="white" />
                    <stop offset="1" stopColor="white" stopOpacity="0.1" />
                </linearGradient>
                <clipPath id={`clip0-${id}`}>
                    <path
                        d="M3 14.8C3 10.3196 3 8.07937 3.87195 6.36808C4.63893 4.86278 5.86278 3.63893 7.36808 2.87195C9.07937 2 11.3196 2 15.8 2H22.2C26.6804 2 28.9206 2 30.6319 2.87195C32.1372 3.63893 33.3611 4.86278 34.1281 6.36808C35 8.07937 35 10.3196 35 14.8V21.2C35 25.6804 35 27.9206 34.1281 29.6319C33.3611 31.1372 32.1372 32.3611 30.6319 33.1281C28.9206 34 26.6804 34 22.2 34H15.8C11.3196 34 9.07937 34 7.36808 33.1281C5.86278 32.3611 4.63893 31.1372 3.87195 29.6319C3 27.9206 3 25.6804 3 21.2V14.8Z"
                        fill="white"
                    />
                </clipPath>
            </defs>
        </svg>
    );
};