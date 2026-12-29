import Image from "next/image";
export function Brand() {
  return (
    <div className="text-center">
      <Image
        className="mx-auto mb-3 w-32 sm:w-40"
        priority
        unoptimized
        width={200}
        height={170}
        src="/branding/gym-cat.svg"
        alt="Seated cat beneath a pink barbell"
      />
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        MyGymFlow
      </h1>
    </div>
  );
}
