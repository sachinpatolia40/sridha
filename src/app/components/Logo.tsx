import logoImage from "../../asset/f5f31fb64e040c9b5790f4cccf4afadc577cd0f3.png";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center ${className}`}>
      <img 
        src={logoImage} 
        alt="Sridha Print & Techno" 
        className="h-12 md:h-14 w-auto object-contain"
      />
    </div>
  );
}