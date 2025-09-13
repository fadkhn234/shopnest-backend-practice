import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  ParseIntPipe,
} from '@nestjs/common';
import { CartService } from './cart.service';

@Controller('cart')
export class CartController {
  constructor(private cartService: CartService) {}

  @Get(':userId')
  async getCart(@Param('userId', ParseIntPipe) userId: number) {
    return this.cartService.getCartByUserId(userId);
  }

  @Post()
  async addItem(
    @Body('userId', ParseIntPipe) userId: number,
    @Body('productId', ParseIntPipe) productId: number,
    @Body('quantity', ParseIntPipe) quantity: number,
  ) {
    return this.cartService.addItem(userId, productId, quantity);
  }

  @Patch(':itemId')
  async updateQuantity(
    @Param('itemId', ParseIntPipe) itemId: number,
    @Body('quantity', ParseIntPipe) quantity: number,
  ) {
    return this.cartService.updateItemQuantity(itemId, quantity);
  }

  @Delete(':itemId')
  async removeItem(@Param('itemId', ParseIntPipe) itemId: number) {
    return this.cartService.removeItem(itemId);
  }
}
