require "spec_helper"

# Índices de documentação que precisam acompanhar os arquivos da pasta: um
# arquivo novo sem linha no índice fica invisível pra quem navega pelo
# índice, e uma linha apontando pra arquivo inexistente é link quebrado.
RSpec.describe "Índices de documentação" do
  root = File.expand_path("../..", __dir__)

  def linked_files(readme_path)
    File.read(readme_path).scan(/\]\(([^)#\s]+\.md)\)/).flatten.reject { |link| link.start_with?("../") }.uniq
  end

  shared_examples "índice de pasta" do |dir, pattern|
    let(:readme) { File.join(root, dir, "README.md") }
    let(:files) { Dir.glob(File.join(root, dir, pattern)).map { |path| File.basename(path) } - [ "README.md" ] }

    it "encontra os arquivos da pasta" do
      expect(files).not_to be_empty
    end

    it "lista todo arquivo da pasta" do
      expect(files - linked_files(readme)).to be_empty
    end

    it "não aponta pra arquivo inexistente" do
      expect(linked_files(readme) - files).to be_empty
    end
  end

  describe "docs/adr/README.md" do
    include_examples "índice de pasta", "docs/adr", "[0-9][0-9][0-9][0-9]-*.md"
  end

  describe "docs/contributing/README.md" do
    include_examples "índice de pasta", "docs/contributing", "*.md"
  end
end
