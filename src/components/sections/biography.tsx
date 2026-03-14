import { SectionHeading } from "../shared/section-heading";
import Image from "next/image";

export function Biography() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4">
        <SectionHeading
          title="Minha história"
          subtitle="Resumo da minha história como pai e empreendedor"
        />

        <div className="w-full mt-4 flex">
          <Image
            className="rounded-4xl mr-14 opacity-95 border-8 border-primary"
            width={300}
            height={0}
            src="/images/profile.png"
            alt="Foto de perfil com o filho"
          />
          <div className="italic">
            <p className="text-md text-muted-foreground w-lg">
              "Ser pai é a maior responsabilidade que a vida pode nos dar, e
              também a maior motivação. Cada dia que acordo, lembro que tenho
              alguém olhando para mim como exemplo. Isso me faz querer ser
              melhor, trabalhar mais, lutar mais e nunca desistir.
            </p>{" "}
            <p className="text-md text-muted-foreground w-lg mt-4 mb-4">
              Sou pai com orgulho, empreendedor por coragem e apaixonado pelo
              que faço. Há muitos anos estou no ramo de preparo de caipirinhas,
              transformando simples ingredientes em momentos de alegria,
              celebração e boas histórias. Empreender não é fácil. Existem
              desafios, noites sem dormir e muito trabalho duro. Mas quando você
              ama o que faz e tem uma família que te inspira… tudo vale a pena.
            </p>{" "}
            <p className="text-md text-muted-foreground w-lg">
              Meu filho me lembra todos os dias o porquê de continuar: crescer,
              construir algo sólido e mostrar que com dedicação é possível
              transformar sonhos em realidade. Ser pai me ensinou a maior lição
              de todas: o verdadeiro sucesso é construir um futuro melhor para
              quem a gente ama."
            </p>{" "}
          </div>
        </div>
      </div>
    </section>
  );
}
