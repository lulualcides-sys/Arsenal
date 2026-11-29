"""Leitor do portal contra páginas REAIS salvas em 29/11/2026 (tests/fixtures)."""
import sys, unittest
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from casaflow import scraper
F = Path(__file__).parent / "fixtures"
BASE = "https://realizacoesimoveismongagua.com.br/"


class Portal(unittest.TestCase):
    def test_casa(self):
        d, _ = scraper.extrair_imovel(BASE + "72528080-casa-em-mongagua-bairro-itaguai.html", (F / "portal_casa_10191.html").read_bytes())
        self.assertEqual((d["codigo"], d["preco"], d["tipo"], d["cidade"], d["bairro"]),
                         ("10.191", "R$ 300.000,00", "Casa", "Mongaguá", "Itaguaí"))
        self.assertEqual((d["dormitorios"], d["suites"], d["banheiros"], d["vagas"]), ("2", "1", "1", "2"))
        self.assertEqual((d["area_construida"], d["area_total"]), ("80 m²", "125 m²"))
        self.assertIn("REFERENCIA DO IMÓVEL: 10.191", d["descricao"])  # descrição original completa
        self.assertEqual(len(d["fotos"]), 22)
        self.assertTrue(all("/properties/photos/17505426/" in f and "/resized/" not in f for f in d["fotos"]))

    def test_campo_vazio_nao_vira_unidade(self):
        d, _ = scraper.extrair_imovel(BASE + "x.html", (F / "portal_apto_10993.html").read_bytes())
        self.assertEqual(d["codigo"], "10.993"); self.assertEqual(d["preco"], "R$ 550.000,00")
        self.assertNotEqual(d["area_total"], "m²")

    def test_listagem(self):
        links = scraper.listar_imoveis(BASE + "p-imoveis-todos-ordenacao-7.html", (F / "portal_lista_p1.html").read_bytes())
        self.assertGreaterEqual(len(links), 15)
        self.assertTrue(all(l.startswith(BASE) and l.endswith(".html") and "#" not in l for l in links))


if __name__ == "__main__":
    unittest.main()
