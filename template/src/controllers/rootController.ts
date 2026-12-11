import { Controller, Get, Route, Tags } from 'tsoa';

@Route('')
@Tags('root')
export class RootController extends Controller {
  @Get()
  public getRoot(): { message: string } {
    return { message: 'Hello World' };
  }
}
