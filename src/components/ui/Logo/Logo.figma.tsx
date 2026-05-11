import figma from "@figma/code-connect";
import { Logo } from "./Logo";

figma.connect(
  Logo,
  "https://www.figma.com/design/JjVl64dlW2yfewwYixOtaE/-%EC%8B%A4%EC%8A%B5-%EA%B3%B5%EC%9C%A0-%ED%8C%8C%EC%9D%BC--%EB%A9%9C%EB%A1%A0-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--Copy-?node-id=2001-8153",
  {
    example: () => <Logo />,
  }
);
