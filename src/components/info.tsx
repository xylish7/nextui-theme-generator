import { Card, CardBody, Link } from "@heroui/react";
import { Info as InfoIcon } from "@phosphor-icons/react";

export default function Info() {
  return (
    <Card className="mb-12 max-w-max mx-auto border border-warning/50">
      <CardBody className="flex items-center text-center p-6">
        <InfoIcon className="text-warning" size={28} />
        <p className="mt-3">
          This theme generator was built for <strong>HeroUI v2</strong> and is no longer maintained.
          <br />
          Check out the official{" "}
          <Link href="https://heroui.com/en/themes" isExternal showAnchorIcon>
            HeroUI Themer
          </Link>
          .
        </p>
      </CardBody>
    </Card>
  );
}
