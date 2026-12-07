import importlib.machinery
import importlib.util
import sys
import unittest
from pathlib import Path

# Carregar o script não pode deixar bin/__pycache__/ pra trás.
sys.dont_write_bytecode = True

SCRIPT = Path(__file__).resolve().parents[2] / "bin" / "graphify-sync-docs"
loader = importlib.machinery.SourceFileLoader("graphify_sync_docs", str(SCRIPT))
spec = importlib.util.spec_from_loader("graphify_sync_docs", loader)
sync = importlib.util.module_from_spec(spec)
loader.exec_module(sync)


def node(node_id, source_file):
    return {"id": node_id, "label": node_id, "source_file": source_file}


def edge(source, target):
    return {"source": source, "target": target, "relation": "references"}


def graph():
    return {
        "directed": False,
        "multigraph": False,
        "graph": {},
        "nodes": [
            node("adr0043", "docs/adr/0043.md"),
            node("kg_old_gotcha", "docs/contributing/knowledge-graph.md"),
            node("kg_heading", "docs/contributing/knowledge-graph.md"),
            node("component_x", "app/frontend/X.tsx"),
        ],
        "links": [
            edge("kg_old_gotcha", "adr0043"),
            edge("component_x", "adr0043"),
        ],
    }


class MergeFragmentsTest(unittest.TestCase):
    def test_troca_os_nos_antigos_do_doc_alterado_pelos_novos(self):
        fragment = {
            "nodes": [node("kg_new_gotcha", "docs/contributing/knowledge-graph.md")],
            "edges": [],
        }

        merged, stats = sync.merge_fragments(graph(), [fragment])

        ids = {n["id"] for n in merged["nodes"]}
        self.assertNotIn("kg_old_gotcha", ids)
        self.assertNotIn("kg_heading", ids)
        self.assertIn("kg_new_gotcha", ids)
        self.assertEqual(stats["removed"], 2)
        self.assertEqual(stats["added"], 1)

    def test_remove_as_arestas_dos_nos_antigos(self):
        fragment = {"nodes": [node("kg_new", "docs/contributing/knowledge-graph.md")], "edges": []}

        merged, _ = sync.merge_fragments(graph(), [fragment])

        self.assertNotIn(("kg_old_gotcha", "adr0043"), {(l["source"], l["target"]) for l in merged["links"]})

    def test_nao_mexe_em_nos_de_arquivos_nao_alterados(self):
        fragment = {"nodes": [node("kg_new", "docs/contributing/knowledge-graph.md")], "edges": []}

        merged, _ = sync.merge_fragments(graph(), [fragment])

        self.assertIn("component_x", {n["id"] for n in merged["nodes"]})
        self.assertIn(("component_x", "adr0043"), {(l["source"], l["target"]) for l in merged["links"]})

    def test_no_reaproveitado_de_outro_arquivo_mantem_a_origem(self):
        fragment = {
            "nodes": [
                node("kg_new", "docs/contributing/knowledge-graph.md"),
                node("adr0043", "docs/contributing/knowledge-graph.md"),
            ],
            "edges": [edge("kg_new", "adr0043")],
        }

        merged, _ = sync.merge_fragments(graph(), [fragment])

        adr = next(n for n in merged["nodes"] if n["id"] == "adr0043")
        self.assertEqual(adr["source_file"], "docs/adr/0043.md")
        self.assertIn(("kg_new", "adr0043"), {(l["source"], l["target"]) for l in merged["links"]})

    def test_descarta_aresta_com_ponta_fora_do_fragmento(self):
        fragment = {
            "nodes": [node("kg_new", "docs/contributing/knowledge-graph.md")],
            "edges": [edge("kg_new", "nao_existe")],
        }

        merged, stats = sync.merge_fragments(graph(), [fragment])

        self.assertEqual(stats["edges"], 0)
        self.assertNotIn("nao_existe", {l["target"] for l in merged["links"]})

    def test_junta_varios_fragmentos_sem_duplicar(self):
        first = {"nodes": [node("a", "docs/a.md"), node("shared", "docs/a.md")], "edges": [edge("a", "shared")]}
        second = {"nodes": [node("b", "docs/b.md"), node("shared", "docs/b.md")], "edges": [edge("b", "shared")]}

        merged, stats = sync.merge_fragments(graph(), [first, second])

        ids = [n["id"] for n in merged["nodes"]]
        self.assertEqual(ids.count("shared"), 1)
        self.assertEqual(stats["edges"], 2)


ADR_FILES = {
    "0042": ("docs/adr/0042-owner.md", "Papel owner sempre tem toda permissão"),
    "0043": ("docs/adr/0043-grafo.md", "Grafo de conhecimento com graphify"),
}


def adr_graph():
    return {
        "directed": False,
        "multigraph": False,
        "graph": {},
        "nodes": [
            {"id": "adr0042", "label": "ADR 0042", "source_file": "docs/contributing/testing.md"},
            {"id": "adr_0042", "label": "ADR 0042", "source_file": ""},
            {"id": "docref_adr_0042", "label": "ADR-0042", "source_file": "docs/x.md"},
            {"id": "doc_0042-owner", "label": "ADR 0042 Owner role", "source_file": "docs/adr/0042-owner.md"},
            node("component_x", "app/frontend/X.tsx"),
        ],
        "links": [
            edge("adr_0042", "component_x"),
            edge("docref_adr_0042", "component_x"),
            edge("doc_0042-owner", "adr0042"),
            edge("adr0042", "component_x"),
        ],
    }


class NormalizeAdrsTest(unittest.TestCase):
    def normalized(self):
        return sync.normalize_adrs(adr_graph(), ADR_FILES)

    def test_cria_o_no_canonico_que_falta(self):
        merged = self.normalized()

        adr = next(n for n in merged["nodes"] if n["id"] == "adr0043")
        self.assertEqual(adr["label"], "ADR 0043 - Grafo de conhecimento com graphify")
        self.assertEqual(adr["source_file"], "docs/adr/0043-grafo.md")

    def test_corrige_rotulo_e_origem_do_no_canonico(self):
        merged = self.normalized()

        adr = next(n for n in merged["nodes"] if n["id"] == "adr0042")
        self.assertEqual(adr["label"], "ADR 0042 - Papel owner sempre tem toda permissão")
        self.assertEqual(adr["source_file"], "docs/adr/0042-owner.md")

    def test_funde_os_ids_duplicados_no_canonico(self):
        merged = self.normalized()

        ids = {n["id"] for n in merged["nodes"]}
        self.assertEqual(ids & {"adr_0042", "docref_adr_0042", "doc_0042-owner"}, set())
        self.assertIn("component_x", ids)

    def test_redireciona_as_arestas_sem_duplicar_nem_laco(self):
        merged = self.normalized()

        pairs = [(l["source"], l["target"]) for l in merged["links"]]
        self.assertEqual(pairs, [("adr0042", "component_x")])

    def test_e_idempotente(self):
        once = self.normalized()
        twice = sync.normalize_adrs(once, ADR_FILES)

        self.assertEqual(once, twice)


class AdrProblemsTest(unittest.TestCase):
    def test_aponta_no_faltando_rotulo_divergente_e_duplicado(self):
        problems = sync.adr_problems(adr_graph(), ADR_FILES)

        text = "\n".join(problems)
        self.assertIn("adr0043", text)
        self.assertIn("adr0042", text)
        self.assertIn("adr_0042", text)

    def test_grafo_normalizado_nao_tem_problema(self):
        merged = sync.normalize_adrs(adr_graph(), ADR_FILES)

        self.assertEqual(sync.adr_problems(merged, ADR_FILES), [])


class AdrFilesTest(unittest.TestCase):
    def test_le_numero_e_titulo_do_h1_de_cada_adr(self):
        files = sync.adr_files(Path(__file__).resolve().parents[2] / "docs" / "adr")

        self.assertEqual(
            files["0043"][1],
            "Grafo de conhecimento do repositório com graphify, versionado no git",
        )
        self.assertNotIn("README", "".join(files))


if __name__ == "__main__":
    unittest.main()
