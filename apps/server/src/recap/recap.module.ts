import { Module } from "@nestjs/common";
import { RecapService } from "./recap.service";
import { RecapResolver } from "./recap.resolver";
import { PrismaModule } from "src/prisma/prisma.module";

@Module({
  imports: [PrismaModule],
  providers: [RecapResolver, RecapService],
})
export class RecapModule {}
