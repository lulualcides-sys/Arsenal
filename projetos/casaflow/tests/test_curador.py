import sys, tempfile, unittest
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from PIL import Image, ImageDraw, ImageFilter
from casaflow import curador

def foto(caminho, tam=(1280, 960), brilho=None, borrar=0):
    im = Image.new("RGB", tam, (200, 200, 200)); d = ImageDraw.Draw(im)
    for i in range(0, tam[0], 40):
        d.rectangle([i, 0, i + 20, tam[1]], fill=(40, 60, 90)); d.line([0, i, tam[0], i * 2 % tam[1]], fill=(250, 240, 200), width=3)
    if brilho is not None: im = Image.new("RGB", tam, (brilho,) * 3)
    if borrar: im = im.filter(ImageFilter.GaussianBlur(borrar))
    im.save(caminho); return caminho

class Fotos(unittest.TestCase):
    def setUp(s): s.d = Path(tempfile.mkdtemp())
    def test_boa_aprovada(s):
        n, ok, _ = curador.avaliar_foto(foto(s.d / "a.jpg")); s.assertTrue(ok); s.assertGreater(n, 70)
    def test_escura_reprovada(s):
        s.assertFalse(curador.avaliar_foto(foto(s.d / "b.jpg", brilho=15))[1])
    def test_borrada_reprovada(s):
        n, ok, m = curador.avaliar_foto(foto(s.d / "c.jpg", borrar=4)); s.assertFalse(ok); s.assertIn("desfocada", m)
    def test_minuscula_reprovada(s):
        s.assertFalse(curador.avaliar_foto(foto(s.d / "e.jpg", tam=(200, 150)))[1])
    def test_arquivo_invalido(s):
        (s.d / "x.jpg").write_bytes(b"lixo"); s.assertFalse(curador.avaliar_foto(s.d / "x.jpg")[1])

class Oportunidade(unittest.TestCase):
    def im(s, preco, area, tipo="Casa", cidade="Mongaguá", **k):
        return dict(preco=preco, area_construida=area, tipo=tipo, cidade=cidade, dormitorios="2", banheiros="1",
                    vagas="1", bairro="X", descricao="d", **k)
    def test_numeros(s):
        s.assertEqual(curador.num("R$ 1.250.000,50"), 1250000.5); s.assertEqual(curador.num("80 m²"), 80)
        s.assertIsNone(curador.num("Consulte"))
        s.assertEqual(curador.num("63.55 m²"), 63.55); s.assertEqual(curador.num("R$ 300.000"), 300000)
    def test_nao_usa_terreno_como_area_da_casa(s):
        s.assertIsNone(curador.area(dict(tipo="Casa", area_total="750 m²")))
        s.assertEqual(curador.area(dict(tipo="Terreno", area_total="300 m²", area_construida=None)), 300)
    def test_aluguel_nao_compara_com_venda(s):
        import json
        venda = [s.im("R$ 300.000", "100 m²") for _ in range(6)]
        aluguel = s.im("R$ 1.500", "100 m²", bruto_json=json.dumps({"finalidade": "Locação"}))
        _, m, alerta = curador.nota_imovel(aluguel, [], curador.comparaveis(venda))
        s.assertIsNone(alerta); s.assertIn("comparáveis", m[0])
    def test_abaixo_da_media_ganha_e_acima_perde(s):
        base = [s.im(f"R$ {300000 + i * 10000}", "100 m²") for i in range(6)]
        med = curador.comparaveis(base)
        fotos = [(80, True)] * 8
        barata = curador.nota_imovel(s.im("R$ 240.000,00", "100 m²"), fotos, med)
        cara = curador.nota_imovel(s.im("R$ 450.000,00", "100 m²"), fotos, med)
        s.assertGreater(barata[0], cara[0]); s.assertIn("abaixo", barata[1][0]); s.assertIn("acima", cara[1][0])
    def test_preco_absurdo_gera_alerta(s):
        med = curador.comparaveis([s.im("R$ 300.000", "100 m²")] * 6)
        s.assertIsNotNone(curador.nota_imovel(s.im("R$ 50.000", "100 m²"), [], med)[2])
    def test_sem_comparaveis_fica_neutro_e_diz(s):
        n, m, _ = curador.nota_imovel(s.im("R$ 300.000", "100 m²", cidade="Peruíbe"), [], {})
        s.assertIn("comparáveis", m[0])
    def test_fotos_ruins_derrubam_a_nota(s):
        med = {}
        boa = curador.nota_imovel(s.im("R$ 1", "1"), [(90, True)] * 8, med)[0]
        ruim = curador.nota_imovel(s.im("R$ 1", "1"), [(30, False)] * 8, med)[0]
        s.assertGreater(boa, ruim + 25)

class Descricao(unittest.TestCase):
    """Trechos REAIS de descrições do portal (29/11/2026) + o exemplo do usuário."""
    def test_entrada_mais_parcelas_real_11475(s):
        r = curador.interpretar("699.000 R$ -200.000 ENTRADA , 100X PARCELAS DE 4.999", "R$ 550.000,00")
        s.assertEqual(r["preco_efetivo"], 699900)
    def test_saldo_devedor_real_11794(s):
        r = curador.interpretar("Condição Financeira / Saldo Devedor: Faltam R$ 36.000,00 para quitação "
                                "(Divididos em 72 parcelas de R$ 450,00).", "R$ 160.000,00")
        s.assertEqual(r["preco_efetivo"], 196000)
    def test_divergencia_real_12013(s):
        r = curador.interpretar("Valor Total do Imóvel: R$ 320.000,00 (Porteira Fechada). Documentação 100% "
                                "Regularizada, Aceita Financiamento Bancário", "R$ 230.000,00")
        s.assertIn("R$ 320.000", r["divergencia"]); s.assertIsNone(r["valor_financiado"])  # '100%' não é valor
    def test_avista_e_financiado_real_10329(s):
        r = curador.interpretar("A VISTA R$175.000,00\nFINANCXIAMENTO BANCARIO R$180.000,00\nESCRITURA DEFINITIVA", "R$ 180.000,00")
        s.assertEqual((r["valor_avista"], r["preco_efetivo"], r["documentacao"]), (175000, 180000, "escritura definitiva"))
    def test_exemplo_do_usuario_75_mil_de_entrada(s):
        r = curador.interpretar("Entrada de R$ 75 mil + 120 parcelas de R$ 1.200,00 direto com o proprietário.", "R$ 75.000,00")
        s.assertEqual(r["preco_efetivo"], 219000); s.assertTrue(any("ENTRADA" in o for o in r["observacoes"]))
    def test_so_entrada_sem_total_nao_compara(s):
        r = curador.interpretar("Apenas 75 mil de entrada e o restante financiado.", "R$ 75.000,00")
        s.assertIsNone(r["preco_efetivo"])
        n, m, _ = curador.nota_imovel(dict(preco="R$ 75.000,00", descricao="Apenas 75 mil de entrada", tipo="Casa",
                                           cidade="X", area_construida="60 m²"), [], {("casa", "x", "venda"): (3000, 9)})
        s.assertTrue(any("não comparável" in x for x in m))
    def test_condicoes(s):
        r = curador.interpretar("Aceita Financiamento Bancário, FGTS, Estuda Carro como Parte de Pagamento e Aceita "
                                "Entrada + Parcelas. Contrato de Compra e Venda", "R$ 1")
        s.assertEqual(r["aceita"], ["financiamento bancário", "FGTS", "entrada + parcelas direto", "carro na negociação"])
        s.assertEqual(r["documentacao"], "contrato de compra e venda")

if __name__ == "__main__": unittest.main()
