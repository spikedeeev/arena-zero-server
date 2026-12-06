import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { CoreModule } from './core/core.module.js';
import { NetworkingModule } from './networking/networking.module.js';
import { RoomsModule } from './rooms/rooms.module.js';
import { PlayersModule } from './players/players.module.js';
import { GameModule } from './game/game.module.js';
import { MatchesModule } from './matches/matches.module.js';

@Module({
  imports: [CoreModule, NetworkingModule, RoomsModule, PlayersModule, GameModule, MatchesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
