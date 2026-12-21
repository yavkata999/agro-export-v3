import test from "node:test";
import assert from "node:assert/strict";
import { origin } from "../content/site";
import { emptyInquiry, inquiryParams, validateInquiry } from "../lib/inquiry";

const input = {
  ...emptyInquiry,
  name: "Иван",
  email: "test@example.org",
  phone: "+359 (88) 123-4567",
  topic: "Поръчка на едро",
  message: "Какви са условията за доставка?",
};

test("inquiries require a topic, plausible phone and meaningful message", () => {
  assert.equal(validateInquiry(input), undefined);
  for (const change of [
    { topic: "" },
    { name: " " },
    { email: "" },
    { phone: "-----1" },
    { phone: "1234567890123456" },
    { message: " кратко       " },
  ])
    assert.ok(validateInquiry({ ...input, ...change }));
});

test("general inquiries preserve field names and leave recipient to the template", () => {
  const params = inquiryParams(input);
  assert.equal(params.reply_to, input.email);
  assert.equal(params.message, input.message);
  assert.equal(params.topic, input.topic);
  assert.equal(params.product_id, "");
  assert.equal("to_email" in params, false);
});

test("product details reach both individual and combined template bodies", () => {
  const product = {
    id: "sample",
    name: "Тест",
    path: "/produkti/example/sample",
    image: "/sample.png",
    brand: "Brand",
    packaging: "5 кг",
  };
  const params = inquiryParams(input, product);
  assert.ok(params.topic.includes(product.id));
  assert.equal("to_email" in params, false);
  for (const body of [params.message, params.text_body])
    for (const value of [
      product.name,
      product.brand,
      product.packaging,
      origin + product.path,
      input.message,
    ])
      assert.ok(body.includes(value));
});
