import { injectable } from 'tsyringe';
import { Item, IItem } from '../Model/Item';
import { CreateItemDTO } from '../types';

@injectable()
export class ItemService {
  /**
   * Creates a new Magic Item
   * @param data - Item creation data
   * @returns Created item
   */
  async createItem(data: CreateItemDTO): Promise<IItem> {
    const item = new Item({
      name: data.name,
      weight: data.weight
    });

    return await item.save();
  }

  /**
   * Gets all items
   * @returns Array of all items
   */
  async getAllItems(): Promise<IItem[]> {
    return await Item.find().populate('mover');
  }

  /**
   * Gets an item by ID
   * @param id - Item ID
   * @returns Item or null
   */
  async getItemById(id: string): Promise<IItem | null> {
    return await Item.findById(id).populate('mover');
  }

  /**
   * Gets all available (not loaded) items
   * @returns Array of available items
   */
  async getAvailableItems(): Promise<IItem[]> {
    return await Item.find({ isLoaded: false });
  }
}