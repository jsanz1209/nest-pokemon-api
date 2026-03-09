import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Document } from 'mongoose';

@Schema()
export class Pokemon extends Document {
  @Prop({ unique: true, index: true, minLength: 2 })
  name!: string;

  @Prop({ unique: true, index: true })
  no!: number;
}

export type PokemonDocument = HydratedDocument<Pokemon>;

export const PokemonSchema = SchemaFactory.createForClass(Pokemon);
