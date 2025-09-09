import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { SuggestionsService } from './suggestions.service';
import { JwtAuthGuard } from '../auth/jwt.guard';

@UseGuards(JwtAuthGuard)
@Controller('suggestions')
export class SuggestionsController {
  constructor(private s: SuggestionsService) {}

  @Post()
  suggest(@Body('input') input: string) {
    return this.s.suggest(input).then(items => ({ suggestions: items }));
  }
}
