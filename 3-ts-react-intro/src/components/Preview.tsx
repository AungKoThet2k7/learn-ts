import Button from "./Button";
import Card from "./Card";
import Container from "./Container";

function Preview() {
  return (
    <Container className="px-50 bg-gray-100 h-dvh pt-10">
      <Card
        className="mb-5"
        heading="Hello React"
        description="Lorem ipsum dolor, sit amet consectetur adipisicing elit. Accusamus accusantium modi possimus quaerat voluptate optio ab libero molestias, consectetur quam, quo commodi esse velit facilis fugit doloremque suscipit iusto similique."
      />
      <Card
        className="mb-5"
        heading="Hello Typescript"
        description="Lorem ipsum dolor, sit amet consectetur adipisicing elit. Accusamus accusantium modi possimus quaerat voluptate optio ab libero molestias, consectetur quam, quo commodi esse velit facilis fugit doloremque suscipit iusto similique."
      />

      <Button className="me-5" varaint="solid">
        {"Solid Btn"}
      </Button>
      <Button className="me-5" varaint="outline">
        {"Outline Btn"}
      </Button>
      <Button className="me-5" varaint="plane">
        {"Plane Btn"}
      </Button>
    </Container>
  );
}

export default Preview;