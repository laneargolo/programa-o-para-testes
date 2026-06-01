const assert = require("assert");
const ServicoDePagamento = require("../src/ServicoDePagamento");

describe("ServicoDePagamento", function () {
  let servico;

  beforeEach(() => {
    servico = new ServicoDePagamento();
  });

  it("deve registrar um pagamento com categoria 'cara' quando valor > 100", function () {
    const pagamento = servico.pagar("0987-7656-3475", "Samar", 156.87);
    assert.equal(pagamento.categoria, "cara");
  });

  it("deve registrar um pagamento com categoria 'padrão' quando valor <= 100", function () {
    const pagamento = servico.pagar("1234-5678-9999", "Copasa", 80.00);
    assert.equal(pagamento.categoria, "padrão");
  });

  it("deve consultar o último pagamento corretamente", function () {
    servico.pagar("1111-2222-3333", "Empresa A", 50.00);
    const ultimo = servico.pagar("4444-5555-6666", "Empresa B", 200.00);

    const consulta = servico.consultarUltimoPagamento();
    assert.equal(consulta, ultimo);
  });

  it("deve retornar null se não houver pagamentos", function () {
    assert.strictEqual(servico.consultarUltimoPagamento(), null);
  });
});