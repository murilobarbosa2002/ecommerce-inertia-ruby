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


if __name__ == "__main__":
    unittest.main()
