import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import CourseRegisterForm from "@/components/course/CourseRegisterForm";

export const metadata: Metadata = {
  title: "Puerto Rican Cooking Course in Madison — $300",
  description:
    "Rican Rice’s first Puerto Rican cooking course in Madison. 4 evening classes, only 5 students. $300, or $280 if paid in full up front, or $75 per class. Register on this page or call (608) 419-7840.",
  openGraph: {
    title: "Puerto Rican Cooking Classes — Rican Rice, Madison",
    description:
      "Learn to cook like in Puerto Rico, in Madison. 4 classes, 5 students. Register for the first session.",
    url: "https://ricanrice.com/cooking-course",
    images: [{ url: "/og", width: 1200, height: 630, alt: "Rican Rice Puerto Rican Cooking Course" }],
  },
};

const classesEs = [
  {
    title: "Clase 1 — Introducción y la base",
    body: "Conocernos, tu nivel en la cocina y lo que quieres aprender. La base de la comida puertorriqueña: el sofrito — qué se necesita y el proceso completo. Haces tu propio sofrito y te lo llevas a casa.",
  },
  {
    title: "Clase 2 — Los arroces",
    body: "Arroz guisado (con pollo, con habichuelas o con gandules) y un buen arrocito blanco.",
  },
  {
    title: "Clase 3 — Los guisos",
    body: "Habichuelas guisadas, un arroz, y pollo guisado o carne de res guisada, a preferencia del grupo.",
  },
  {
    title: "Clase 4 — Graduación",
    body: "Cocinamos juntos; cada alumno demuestra lo que aprendió y cerramos comiendo lo que se preparó.",
  },
];

const faqEs = [
  ["¿Cómo es el curso?", "4 clases en las tardes (6:00 p.m.), de 3 horas cada una, una vez por semana. Eric demuestra cada plato y después el grupo cocina junto con las tareas repartidas. Cada clase termina comiendo lo que se preparó."],
  ["¿Dónde es?", "En una cocina comercial licenciada en Madison (la dirección se confirma al registrarte)."],
  ["¿Necesito experiencia?", "No. El curso está hecho para principiantes y para quien ya cocina y quiere la técnica boricua."],
  ["¿En qué idioma es la clase?", "Las clases serán en español o en inglés, a preferencia del alumno."],
  ["¿Cuántas personas hay en el curso?", "Solo 5 alumnos. Atención personal de verdad."],
  ["¿Qué incluye el precio?", "La instrucción de las 4 clases, el acompañamiento de Eric entre clases si practicas en tu casa y te surge una duda, el espacio para una clase opcional si el grupo la necesita, y tu sofrito de la primera clase."],
  ["¿Cuánto cuesta y cómo pago?", "Curso completo: 300 dólares. Si quieres pagar por adelantado: 280 dólares. De lo contrario, si quieres pagar por clase, son 75 dólares por clase, con un total final de 300 dólares — con la opción de pagar la primera clase por adelantado como depósito para agarrar tu espacio."],
  ["¿Cómo me registro?", "Aquí en esta página, o llamando o enviando un mensaje de texto al (608) 419-7840. Tan pronto se llenen los 5 espacios, anunciamos la fecha de inicio a los registrados."],
];

export default function CookingCoursePage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="pt-36 pb-16 relative overflow-hidden bg-[#3B160D]">
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#C8952C]" />
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#C8952C]" />
        <div className="relative z-10 max-w-3xl mx-auto px-8 sm:px-12">
          <p className="text-[#C8952C] text-xs font-bold tracking-widest uppercase mb-4">
            Madison · Solo 5 alumnos · Only 5 students
          </p>
          <h1
            className="text-4xl sm:text-6xl font-bold text-white leading-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Curso de cocina puertorriqueña
          </h1>
          <p className="text-white/70 text-lg mt-4">Rican Rice · Madison, Wisconsin</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#register"
              className="bg-[#E8192C] text-white font-bold text-base px-8 py-4 hover:bg-[#c8000f] transition-colors"
            >
              Registrarme / Register
            </a>
            <a
              href="tel:+16084197840"
              className="border-2 border-white/70 text-white font-bold text-base px-6 py-4 inline-flex items-center gap-2 hover:bg-white hover:text-[#3B160D] transition-colors"
            >
              <Phone className="w-4 h-4" />
              (608) 419-7840
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-8 sm:px-12 space-y-8 text-[#1C1C1E]">
          <p className="text-xs font-bold tracking-widest uppercase text-[#C8952C]">Español</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#001840]" style={{ fontFamily: "var(--font-display)" }}>
            Curso de cocina puertorriqueña de Rican Rice
          </h2>
          <p className="text-xl font-semibold text-[#3B160D]">
            ¿Quieres aprender a cocinar como en Puerto Rico, aquí en Madison?
          </p>
          <p className="text-[#3A3A3C] leading-relaxed">
            Nos han llegado mensajes preguntando, vimos el interés en la comunidad, y aquí está: el primer curso de cocina puertorriqueña de Rican Rice. No importa si nunca has cocinado o si ya cocinas y quieres la sazón boricua de verdad — en este curso aprendes la base completa de nuestra cocina, paso a paso, en un grupo pequeño donde recibes atención personal.
          </p>
          <p className="text-[#3A3A3C] leading-relaxed">
            Nuestro curso es de solo 5 alumnos, así que cada estudiante trabaja de cerca con el chef. Eric demuestra cada plato primero, y después el grupo cocina junto, con las tareas repartidas, hasta sentarse a comer lo que prepararon.
          </p>
          <p className="text-[#3A3A3C] leading-relaxed font-semibold">
            Solo hay 5 espacios en esta primera sesión y se van a ir rápido. Tan pronto se apunten los primeros cinco, anunciamos la fecha de inicio.
          </p>

          <h3 className="text-2xl font-bold text-[#001840] pt-4" style={{ fontFamily: "var(--font-display)" }}>
            Las 4 clases
          </h3>
          <ol className="space-y-4">
            {classesEs.map((item) => (
              <li key={item.title} className="border-l-4 border-[#C8952C] pl-4">
                <p className="font-bold text-[#001840]">{item.title}</p>
                <p className="text-[#3A3A3C] text-sm leading-relaxed mt-1">{item.body}</p>
              </li>
            ))}
          </ol>
          <p className="text-[#3A3A3C] leading-relaxed">
            Prometemos que sales de aquí sabiendo hacer un arroz bien guisado — así sea con pollo, con habichuelas o con gandules. Un buen pollo guisado o una buena carne de res guisada. Obviamente, un buen arrocito blanco, y guisar habichuelas. Y hacer sofrito puertorriqueño.
          </p>

          <h3 className="text-2xl font-bold text-[#001840] pt-4" style={{ fontFamily: "var(--font-display)" }}>
            Tu instructor
          </h3>
          <p className="text-[#3A3A3C] leading-relaxed">
            Eric Romero, chef y fundador de Rican Rice Catering — el catering puertorriqueño de Madison. Cocina desde que tiene 11 años, y su sazón viene de tres generaciones de cocina boricua. Su lema lo dice todo: “Usted hace la fiesta, nosotros hacemos la comida.”
          </p>

          <h3 className="text-2xl font-bold text-[#001840] pt-4" style={{ fontFamily: "var(--font-display)" }}>
            Preguntas frecuentes
          </h3>
          <dl className="space-y-5">
            {faqEs.map(([q, a]) => (
              <div key={q}>
                <dt className="font-bold text-[#001840]">{q}</dt>
                <dd className="text-[#3A3A3C] text-sm leading-relaxed mt-1">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-16 bg-[#f9f6f0] border-y border-[#C8952C]/30">
        <div className="max-w-3xl mx-auto px-8 sm:px-12 space-y-6 text-[#1C1C1E]">
          <p className="text-xs font-bold tracking-widest uppercase text-[#C8952C]">English</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#001840]" style={{ fontFamily: "var(--font-display)" }}>
            Rican Rice Puerto Rican Cooking Course — Madison
          </h2>
          <p className="text-xl font-semibold text-[#3B160D]">
            Want to learn to cook like in Puerto Rico, right here in Madison?
          </p>
          <p className="text-[#3A3A3C] leading-relaxed">
            You asked, we listened: Rican Rice is opening its first Puerto Rican cooking course in Madison. Only 5 students per session, 4 evening classes (6:00 p.m.). As soon as the first five students sign up, we will announce the start date.
          </p>
          <ul className="space-y-3 text-[#3A3A3C] leading-relaxed">
            <li className="border-l-4 border-[#C8952C] pl-4">
              <span className="font-bold text-[#001840]">Class 1:</span> an introduction to our culture and food — sofrito, sazón and adobo, the base of everything. Each student makes their own sofrito to take home.
            </li>
            <li className="border-l-4 border-[#C8952C] pl-4">
              <span className="font-bold text-[#001840]">Classes 2 to 4:</span> hands-on cooking. The group chooses: white rice or rice mixed with gandules, stewed chicken or stewed beef. Every class is different, and you eat what you cook.
            </li>
          </ul>
          <p className="text-[#3A3A3C] leading-relaxed">
            We promise you will leave knowing how to make a well-seasoned rice — with chicken, with beans, or with gandules. A good stewed chicken or a good stewed beef. Of course, a good white rice, and how to stew beans. And how to make Puerto Rican sofrito.
          </p>
          <p className="text-[#3A3A3C] leading-relaxed">
            Classes are in the evening at 6:00 p.m., about 3 hours each, once a week, in a licensed commercial kitchen in Madison. The address is confirmed when you register. No experience is required. Class language is Spanish or English, at the student’s preference. The price includes instruction for all 4 classes, Eric’s help between classes if you practice at home, room for an optional extra class if the group needs it, and your sofrito from class 1.
          </p>
          <p className="text-[#3A3A3C] leading-relaxed">
            Instructor: Eric Romero, chef and founder of Rican Rice Catering in Madison. He has been cooking since he was 11, and his sazón comes from three generations of Puerto Rican cooking.
          </p>
          <p className="text-lg font-semibold text-[#001840]" style={{ fontFamily: "var(--font-display)" }}>
            You make the party, we make the food.
          </p>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-8 sm:px-12">
          <h2 className="text-3xl font-bold text-[#001840] mb-8 text-center" style={{ fontFamily: "var(--font-display)" }}>
            Precio / Price
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { price: "$300", title: "Curso completo", note: "Full course" },
              { price: "$280", title: "Por adelantado", note: "Paid in full up front" },
              { price: "$75", title: "Por clase", note: "Per class · $300 total · first class is the deposit" },
            ].map((card) => (
              <div key={card.price + card.title} className="border border-gray-200 p-6 text-center">
                <p className="text-4xl font-bold text-[#C8952C]" style={{ fontFamily: "var(--font-display)" }}>
                  {card.price}
                </p>
                <p className="font-bold text-[#001840] mt-2">{card.title}</p>
                <p className="text-sm text-[#6E6E73] mt-1">{card.note}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-[#6E6E73] mt-6">
            Solo 5 espacios en esta primera sesión. / Only 5 spots in this first session.
          </p>
        </div>
      </section>

      <section id="register" className="py-16 bg-[#f9f6f0] scroll-mt-32">
        <div className="max-w-3xl mx-auto px-8 sm:px-12">
          <div className="bg-white border border-gray-200 p-8 sm:p-10">
            <CourseRegisterForm />
            <p className="text-center text-sm text-[#6E6E73] mt-6">
              O llama o envía un texto al{" "}
              <Link href="tel:+16084197840" className="font-bold text-[#001435] hover:text-[#E8192C]">
                (608) 419-7840
              </Link>
              . Or call or text to save your spot.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
