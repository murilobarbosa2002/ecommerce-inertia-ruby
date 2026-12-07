require "rails_helper"

# Os ícones do menu lateral reagem ao mouse (crescem e balançam) e ao clique,
# no Chromium real: o jsdom não tem a Web Animations API.
RSpec.describe "Efeito nos ícones do menu lateral", type: :system do
  before do
    sign_in_as_admin(permissions: %w[manage_admins manage_roles])
    visit admin_admins_path
    expect(page).to have_css("aside a", text: "Admins", wait: 10)
  end

  def running_animations(label)
    page.evaluate_script(<<~JS)
      (() => {
        const link = [...document.querySelectorAll("aside a")].find((a) => a.textContent.includes("#{label}"));
        return link.querySelector("[data-icon-nudge]").getAnimations().length;
      })()
    JS
  end

  it "passar o mouse no item anima o ícone" do
    expect(running_animations("Papéis")).to eq(0)

    find("aside a", text: "Papéis").hover

    expect(running_animations("Papéis")).to be >= 1
  end

  it "o ícone do item selecionado dá um pulo ao navegar" do
    find("aside a", text: "Papéis").click

    expect(page).to have_css("aside a[aria-current=page]", text: "Papéis", wait: 10)
    expect(running_animations("Papéis")).to be >= 1
  end
end
