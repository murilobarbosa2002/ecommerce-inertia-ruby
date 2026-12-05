require "json"
require "spec_helper"

# A versão do package.json é a fonte única (docs/adr/0052): arquivo de
# changelog, linha do índice, tag e release derivam dela (docs/adr/0054). Um
# PR que sobe a versão sem o arquivo da versão, ou um arquivo de versão sem
# linha no índice, deixa o número exibido no painel sem explicação.
RSpec.describe "Versões e changelog" do
  root = File.expand_path("../..", __dir__)
  version_pattern = /\Av(\d+)\.(\d+)\.(\d+)(-[\w.]+)?\.md\z/

  def version_key(version)
    version.split("-").first.split(".").map(&:to_i)
  end

  let(:package_version) { JSON.parse(File.read(File.join(root, "package.json"))).fetch("version") }
  let(:version_files) do
    Dir.glob(File.join(root, "docs/changelog/v*.md")).map { |path| File.basename(path) }.select { |name| name.match?(version_pattern) }
  end
  let(:file_versions) { version_files.map { |name| name.delete_prefix("v").delete_suffix(".md") } }
  let(:index) { File.read(File.join(root, "CHANGELOG.md")) }
  let(:indexed_files) { index.scan(%r{\]\(docs/changelog/(v[^)\s]+\.md)\)}).flatten.uniq }

  it "encontra os arquivos de versão" do
    expect(version_files).not_to be_empty
  end

  it "a versão do package.json tem o arquivo docs/changelog/vX.Y.Z.md" do
    expect(version_files).to include("v#{package_version}.md")
  end

  it "nenhum arquivo de versão é maior que a versão do package.json (versão esquecida)" do
    newer = file_versions.select { |version| (version_key(version) <=> version_key(package_version)) == 1 }

    expect(newer).to be_empty
  end

  it "todo arquivo de versão tem linha no índice do CHANGELOG.md" do
    expect(version_files - indexed_files).to be_empty
  end

  it "o índice não aponta para arquivo de versão inexistente" do
    expect(indexed_files - version_files).to be_empty
  end

  it "o índice lista as versões da mais recente para a mais antiga" do
    listed = indexed_files.map { |name| name.delete_prefix("v").delete_suffix(".md") }

    expect(listed).to eq(listed.sort_by { |version| version_key(version) }.reverse)
  end

  it "cada arquivo de versão declara a própria tag" do
    wrong = version_files.reject do |name|
      tag = name.delete_suffix(".md")
      File.read(File.join(root, "docs/changelog", name)).include?("- **Tag:** `#{tag}`")
    end

    expect(wrong).to be_empty
  end
end
