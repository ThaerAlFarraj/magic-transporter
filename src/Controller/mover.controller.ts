import { Request, Response } from 'express';
import { injectable } from 'tsyringe';
import { MoverService } from '../Service/mover.service';

/**
 * Controller handling Magic Mover HTTP requests
 */
@injectable()
export class MoverController {
  constructor(private moverService: MoverService) {}

  /**
   * Creates a new Magic Mover
   * @route POST /api/movers
   */
  createMover = async (req: Request, res: Response): Promise<void> => {
    try {
      const mover = await this.moverService.createMover(req.body);
      res.status(201).json({
        success: true,
        data: mover
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  };

  /**
   * Gets all Magic Movers
   * @route GET /api/movers
   */
  getAllMovers = async (req: Request, res: Response): Promise<void> => {
    try {
      const movers = await this.moverService.getAllMovers();
      res.status(200).json({
        success: true,
        count: movers.length,
        data: movers
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  };

  /**
   * Gets a Magic Mover by ID
   * @route GET /api/movers/:id
   */
  getMoverById = async (req: Request, res: Response): Promise<void> => {
    try {
      const mover = await this.moverService.getMoverById(req.params.id);
      
      if (!mover) {
        res.status(404).json({
          success: false,
          error: 'Mover not found'
        });
        return;
      }

      res.status(200).json({
        success: true,
        data: mover
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  };

  /**
   * Loads items onto a Magic Mover
   * @route POST /api/movers/:id/load
   */
  loadItems = async (req: Request, res: Response): Promise<void> => {
    try {
      const mover = await this.moverService.loadItems(req.params.id, req.body);
      res.status(200).json({
        success: true,
        message: 'Items loaded successfully',
        data: mover
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  };

  /**
   * Starts a mission for a Magic Mover
   * @route POST /api/movers/:id/start-mission
   */
  startMission = async (req: Request, res: Response): Promise<void> => {
    try {
      const mover = await this.moverService.startMission(req.params.id);
      res.status(200).json({
        success: true,
        message: 'Mission started successfully',
        data: mover
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  };

  /**
   * Ends a mission and unloads all items
   * @route POST /api/movers/:id/end-mission
   */
  endMission = async (req: Request, res: Response): Promise<void> => {
    try {
      const mover = await this.moverService.endMission(req.params.id);
      res.status(200).json({
        success: true,
        message: 'Mission ended successfully',
        data: mover
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  };

  /**
   * Gets top performing movers
   * @route GET /api/movers/top-performers
   */
  getTopPerformers = async (req: Request, res: Response): Promise<void> => {
    try {
      const movers = await this.moverService.getTopPerformers();
      res.status(200).json({
        success: true,
        count: movers.length,
        data: movers
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  };
}