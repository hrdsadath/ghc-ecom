import { Transform, Type } from 'class-transformer';
import { IsEmail, IsOptional, IsString, IsUUID, Matches, ValidateNested } from 'class-validator';
import { ShippingAddressDto } from './shipping-address.dto';

export class CreateQuoteDto {
  @IsUUID()
  cartId!: string;

  @IsOptional()
  @IsUUID()
  addressId?: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => ShippingAddressDto)
  shippingAddress?: ShippingAddressDto;

  @IsOptional()
  @IsString()
  @Matches(/^[A-Za-z0-9_-]+$/)
  couponCode?: string;

  @IsOptional()
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() || undefined : value,
  )
  @IsEmail()
  contactEmail?: string;
}
