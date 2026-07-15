import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { DocsSidebarAside } from "@/components/docs/DocsSidebarAside";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Nav />
      <div className="container-page pt-28">
        <div className="lg:grid lg:grid-cols-[248px_minmax(0,1fr)] lg:gap-10">
          <DocsSidebarAside />
          <div className="min-w-0 pb-20">{children}</div>
        </div>
      </div>
      <Footer />
    </>
  );
}
