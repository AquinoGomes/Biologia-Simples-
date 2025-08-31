
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-700 to-green-500 text-white py-20 px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold mb-4"
        >
          Curso Completo de Ciências Biológicas
        </motion.h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-6">
          Aprenda Biologia de forma simples e prática. Do básico ao avançado: aulas, exercícios, experimentos e muito mais.
        </p>
        <Button size="lg" className="rounded-2xl shadow-lg">
          Inscreva-se Agora
        </Button>
      </section>

      {/* Sobre o Curso */}
      <section className="py-16 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">O que você vai aprender</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            "Citologia e Bioquímica",
            "Genética e Evolução",
            "Ecologia e Sustentabilidade",
            "Botânica e Zoologia",
            "Histologia e Fisiologia Humana",
            "Revisão + Questões de Vestibulares"
          ].map((topic, i) => (
            <Card key={i} className="rounded-2xl shadow-md hover:shadow-lg transition">
              <CardContent className="p-6 text-center font-medium">
                {topic}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Benefícios */}
      <section className="bg-gray-100 py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Por que escolher este curso?</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            "🎓 Conteúdo completo e atualizado",
            "📘 Ebooks e Mapas Mentais exclusivos",
            "🧪 Experimentos práticos para aprender fazendo",
            "🎯 Preparação para ENEM e Concursos",
            "👨‍🏫 Aulas claras e objetivas",
            "📜 Certificado digital de conclusão"
          ].map((benefit, i) => (
            <Card key={i} className="rounded-2xl shadow-md">
              <CardContent className="p-6 text-center">{benefit}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Pronto para transformar seu aprendizado em resultados?
        </h2>
        <Button size="lg" className="rounded-2xl shadow-lg">
          Garantir Minha Vaga
        </Button>
      </section>

      {/* Footer */}
      <footer className="bg-green-700 text-white py-6 text-center">
        <p>© 2025 Curso de Ciências Biológicas | Prof. Gomes</p>
      </footer>
    </div>
  );
}
