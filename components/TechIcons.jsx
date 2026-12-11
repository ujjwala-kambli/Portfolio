"use client";

export function HtmlIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M4 2L5.8 19.5L12 21.2L18.2 19.5L20 2H4Z" fill="#E44D26"/>
      <path d="M12 3.6V19.6L16.8 18.2L18.4 3.6H12Z" fill="#F16529"/>
      <path d="M8.2 7.1H15.8L15.6 9.1H10.4L10.6 11.1H15.4L14.9 16.3L12 17.1L9.1 16.3L8.9 14.1H7L7.3 17.9L12 19.2L16.7 17.9L17.4 7.1H8.2Z" fill="#FFFFFF"/>
    </svg>
  );
}

export function CssIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M4 2L5.8 19.5L12 21.2L18.2 19.5L20 2H4Z" fill="#1572B6"/>
      <path d="M12 3.6V19.6L16.8 18.2L18.4 3.6H12Z" fill="#33A9DC"/>
      <path d="M12 7.1H8.2L8.4 9.1H12V7.1ZM12 11.1H10.4L10.6 13.1H12V11.1ZM12 17.1L9.1 16.3L8.9 14.1H7L7.3 17.9L12 19.2V17.1Z" fill="#FFFFFF"/>
      <path d="M12 7.1V9.1H15.6L15.4 11.1H12V13.1H15.2L14.7 16.3L12 17.1V19.2L16.7 17.9L17.4 7.1H12Z" fill="#EBEBEB"/>
    </svg>
  );
}

export function JsIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <rect width="24" height="24" rx="4" fill="#F7DF1E"/>
      <path d="M6 18.5V14.5H7.8V17C7.8 17.8 8.3 18.2 9 18.2C9.6 18.2 10.1 17.8 10.1 17.1V12H12V17.1C12 18.9 10.8 19.8 9 19.8C7.3 19.8 6 18.9 6 18.5ZM13.8 17.6L15.2 16.7C15.9 17.7 16.8 18.2 17.9 18.2C18.8 18.2 19.5 17.7 19.5 17C19.5 16.2 18.8 15.8 17.6 15.3L16.7 14.9C15.2 14.3 14.2 13.5 14.2 12C14.2 10.5 15.5 9.4 17.2 9.4C18.6 9.4 19.7 10 20.4 11.2L18.9 12.1C18.4 11.3 17.7 11 17.1 11C16.5 11 15.9 11.4 15.9 12C15.9 12.6 16.4 13 17.4 13.4L18.3 13.8C20 14.5 21.1 15.4 21.1 16.9C21.1 18.6 19.8 19.8 17.8 19.8C16.1 19.8 14.7 19 13.8 17.6Z" fill="#000000"/>
    </svg>
  );
}

export function ReactIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <ellipse cx="12" cy="12" rx="3.5" ry="3.5" fill="#61DAFB"/>
      <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(0 12 12)"/>
      <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(60 12 12)"/>
      <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.5" transform="rotate(120 12 12)"/>
    </svg>
  );
}

export function NextIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" fill="#000000"/>
      <path d="M15.5 8.5V15.5M8.5 8.5V15.5L16.2 16.8" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export function TailwindIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z" fill="#06B6D4"/>
    </svg>
  );
}

export function NodeIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 2L21 7.2V16.8L12 22L3 16.8V7.2L12 2Z" fill="#339933"/>
      <path d="M12 4.2L18.8 8.1V15.9L12 19.8L5.2 15.9V8.1L12 4.2Z" fill="#3E863D"/>
      <path d="M12 6.5L8 8.8V13.4L12 15.7L16 13.4V8.8L12 6.5Z" fill="#FFFFFF"/>
    </svg>
  );
}

export function ExpressIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="4" fill="#2D2522"/>
      <text x="12" y="16" fill="#FFFFFF" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">ex</text>
    </svg>
  );
}

export function MongoIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 2C12 2 6.5 8 6.5 13.5C6.5 17 9 20.5 12 22C15 20.5 17.5 17 17.5 13.5C17.5 8 12 2 12 2Z" fill="#47A248"/>
      <path d="M12 2V22C12.3 22 12.6 21.9 12.9 21.7C15.4 20.3 17.5 17.1 17.5 13.5C17.5 8 12 2 12 2Z" fill="#499D4A"/>
      <path d="M12 2V22C11.7 22 11.4 21.9 11.1 21.7C8.6 20.3 6.5 17.1 6.5 13.5C6.5 8 12 2 12 2Z" fill="#3FA037"/>
    </svg>
  );
}

export function MysqlIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="4" fill="#00618A"/>
      <text x="12" y="16" fill="#E48E00" fontSize="9" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">SQL</text>
    </svg>
  );
}

export function PhpIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <ellipse cx="12" cy="12" rx="11" ry="8" fill="#777BB4"/>
      <text x="12" y="15" fill="#FFFFFF" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">php</text>
    </svg>
  );
}

export function GitIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M21.7 11.3L12.7 2.3C12.3 1.9 11.7 1.9 11.3 2.3L9.3 4.3L11.8 6.8C12.4 6.6 13.2 6.8 13.6 7.3C14.2 7.8 14.3 8.6 14.1 9.3L16.5 11.7C17.2 11.5 18 11.6 18.5 12.1C19.1 12.7 19.1 13.7 18.5 14.3C17.9 14.9 16.9 14.9 16.3 14.3C15.8 13.8 15.7 13 15.9 12.3L13.7 10.1V15.9C13.9 16.1 14 16.4 14 16.7C14 17.5 13.3 18.2 12.5 18.2C11.7 18.2 11 17.5 11 16.7C11 16.1 11.4 15.5 12 15.3V9.8C11.4 9.6 11 9 11 8.3C11 8 11.1 7.7 11.2 7.4L8.8 5L2.3 11.5C1.9 11.9 1.9 12.5 2.3 12.9L11.3 21.9C11.7 22.3 12.3 22.3 12.7 21.9L21.7 12.9C22.1 12.4 22.1 11.8 21.7 11.3Z" fill="#F05032"/>
    </svg>
  );
}

export function PythonIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M11.9 2C8.7 2 8.9 3.4 8.9 3.4L8.9 4.9H12.1V5.4H6.2C3.9 5.4 3.5 7.1 3.5 8.8C3.5 10.6 4.3 11.2 6.2 11.2H7.2V9.8C7.2 8.1 8.6 8.1 8.6 8.1H12V8.1C13.5 8.1 13.8 7 13.8 5.7V3.4C13.8 3.4 13.8 2 11.9 2ZM10.5 3.1C10.9 3.1 11.2 3.4 11.2 3.8C11.2 4.2 10.9 4.5 10.5 4.5C10.1 4.5 9.8 4.2 9.8 3.8C9.8 3.4 10.1 3.1 10.5 3.1Z" fill="#387EB8"/>
      <path d="M12.1 22C15.3 22 15.1 20.6 15.1 20.6L15.1 19.1H11.9V18.6H17.8C20.1 18.6 20.5 16.9 20.5 15.2C20.5 13.4 19.7 12.8 17.8 12.8H16.8V14.2C16.8 15.9 15.4 15.9 15.4 15.9H12V15.9C10.5 15.9 10.2 17 10.2 18.3V20.6C10.2 20.6 10.2 22 12.1 22ZM13.5 20.9C13.1 20.9 12.8 20.6 12.8 20.2C12.8 19.8 13.1 19.5 13.5 19.5C13.9 19.5 14.2 19.8 14.2 20.2C14.2 20.6 13.9 20.9 13.5 20.9Z" fill="#FFE052"/>
    </svg>
  );
}

export function JavaIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M9.8 18.4C9.8 18.4 8.7 18.7 10.5 18.9C12.7 19.2 14.5 19.1 16.7 18.4C16.7 18.4 17.3 18.8 16.5 19.2C14.5 20 10.8 20.2 8.7 19.2C7.9 18.9 9.8 18.4 9.8 18.4Z" fill="#E76F00"/>
      <path d="M9.2 16.4C9.2 16.4 7.8 16.8 10.1 17.1C12.9 17.4 15.2 17.4 18 16.5C18 16.5 18.7 17 17.7 17.4C15.2 18.4 10.5 18.6 7.8 17.4C6.9 17 9.2 16.4 9.2 16.4Z" fill="#E76F00"/>
      <path d="M13.2 11.8C14.4 13.1 13.7 14.4 13.7 14.4C13.7 14.4 15.5 13.3 14.5 11.6C13.6 10.2 12.8 9.5 15.4 7C15.4 7 12 8.1 13.2 11.8Z" fill="#5382A1"/>
      <path d="M17.4 14.8C18.6 15.7 19.9 15.2 19.9 15.2C19.9 15.2 18.9 14.8 17.7 14.4C16.3 14 15.4 13.7 15.6 12.8C15.8 11.5 17 11 17 11C17 11 14.4 11.4 14.6 13.3C14.8 15.3 17.4 14.8 17.4 14.8Z" fill="#5382A1"/>
    </svg>
  );
}

export function CppIcon({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 2L21 7.2V16.8L12 22L3 16.8V7.2L12 2Z" fill="#00599C"/>
      <text x="12" y="16" fill="#FFFFFF" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">C++</text>
    </svg>
  );
}
