import { Request, Response } from 'express';
import { injectable } from 'tsyringe';
import { ItemService } from '../Service/item.service';

/**
 * Controller handling Magic Item HTTP requests
 */
@injectable()
export class ItemController {
  constructor(private itemService: ItemService) {}

  /**
   * Creates a new Magic Item
   * @route POST /api/items
   */
  createItem = async (req: Request, res: Response): Promise<void> => {
    try {
      const item = await this.itemService.createItem(req.body);
      res.status(201).json({
        success: true,
        data: item
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  };

  /**
   * Gets all Magic Items
   * @route GET /api/items
   */
  getAllItems = async (req: Request, res: Response): Promise<void> => {
    try {
      const items = await this.itemService.getAllItems();
      res.status(200).json({
        success: true,
        count: items.length,
        data: items
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  };

  /**
   * Gets a Magic Item by ID
   * @route GET /api/items/:id
   */
  getItemById = async (req: Request, res: Response): Promise<void> => {
    try {
      const item = await this.itemService.getItemById(req.params.id);
      
      if (!item) {
        res.status(404).json({
          success: false,
          error: 'Item not found'
        });
        return;
      }

      res.status(200).json({
        success: true,
        data: item
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  };

  /**
   * Gets all available (not loaded) items
   * @route GET /api/items/available
   */
  getAvailableItems = async (req: Request, res: Response): Promise<void> => {
    try {
      const items = await this.itemService.getAvailableItems();
      res.status(200).json({
        success: true,
        count: items.length,
        data: items
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  };
}