import NextLink from "next/link";
export const ProjectOverview = () => {
  return (
    <div className="flex flex-col items-center justify-end">
      <h1 className="text-3xl font-semibold mb-4">Hesa.AI</h1>
      <p className="text-center">
        Your intelligent AI assistant powered by{" "}
        <Link href="https://groq.com/">Groq</Link> with lightning-fast
        responses. Built with Next.js and the{" "}
        <Link href="https://sdk.vercel.ai/docs">AI SDK</Link>.
      </p>
    </div>
  );
};

const Link = ({
  children,
  href,
}: {
  children: React.ReactNode;
  href: string;
}) => {
  return (
    <NextLink
      target="_blank"
      className="text-primary hover:text-primary/80 transition-colors duration-75 underline underline-offset-4"
      href={href}
    >
      {children}
    </NextLink>
  );
};
