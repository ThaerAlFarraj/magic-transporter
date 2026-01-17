import { injectable } from 'tsyringe';
import { Mover, IMover } from '../Model/Mover';
import { Item } from '../Model/Item';
import { ActivityLog } from '../Model/ActivityLog';
import { CreateMoverDTO, LoadItemsDTO, QuestState, ActivityAction } from '../types';

/**
 * Service class handling Magic Mover business logic
 */
@injectable()
export class MoverService {
  /**
   * Creates a new Magic Mover
   * @param data - Mover creation data
   * @returns Created mover
   */
  async createMover(data: CreateMoverDTO): Promise<IMover> {
    const mover = new Mover({
      name: data.name,
      weightLimit: data.weightLimit,
      questState: QuestState.RESTING
    });
    

    return await mover.save();
  }

  /**
   * Gets all movers
   * @returns Array of all movers
   */
  async getAllMovers(): Promise<IMover[]> {
    return await Mover.find().populate('items');
  }

  /**
   * Gets a mover by ID
   * @param id - Mover ID
   * @returns Mover or null
   */
  async getMoverById(id: string): Promise<IMover | null> {
    return await Mover.findById(id).populate('items');
  }

  /**
   * Loads items onto a mover
   * @param moverId - Mover ID
   * @param data - Items to load
   * @returns Updated mover
   */
  async loadItems(moverId: string, data: LoadItemsDTO): Promise<IMover> {
    const mover = await Mover.findById(moverId);
    
    if (!mover) {
      throw new Error('Mover not found');
    }

    if (mover.questState === QuestState.ON_MISSION) {
      throw new Error('Cannot load items while on a mission');
    }

    // Fetch items to load
    const items = await Item.find({ _id: { $in: data.itemIds } });

    if (items.length !== data.itemIds.length) {
      throw new Error('One or more items not found');
    }

    // Check if any items are already loaded
    const alreadyLoaded = items.filter(item => item.isLoaded);
    if (alreadyLoaded.length > 0) {
      throw new Error(`Items already loaded: ${alreadyLoaded.map(i => i.name).join(', ')}`);
    }

    // Calculate total weight
    const totalWeight = items.reduce((sum, item) => sum + item.weight, 0);
    const newLoad = mover.currentLoad + totalWeight;

    if (newLoad > mover.weightLimit) {
      throw new Error(
        `Cannot load items. Total weight (${newLoad}) exceeds limit (${mover.weightLimit})`
      );
    }

    // Update mover
    mover.currentLoad = newLoad;
    mover.items.push(...items.map(item => item._id));
    mover.questState = QuestState.LOADING;

    // Update items
    await Item.updateMany(
      { _id: { $in: data.itemIds } },
      { isLoaded: true, mover: mover._id }
    );

    // Create activity log
    await ActivityLog.create({
      mover: mover._id,
      action: ActivityAction.LOADING,
      items: items.map(item => item._id)
    });

    return await mover.save();
  }

  /**
   * Starts a mission for a mover
   * @param moverId - Mover ID
   * @returns Updated mover
   */
  async startMission(moverId: string): Promise<IMover> {
    const mover = await Mover.findById(moverId);

    if (!mover) {
      throw new Error('Mover not found');
    }

    if (mover.questState === QuestState.ON_MISSION) {
      throw new Error('Mover is already on a mission');
    }

    if (mover.items.length === 0) {
      throw new Error('Cannot start mission without any items');
    }

    mover.questState = QuestState.ON_MISSION;

    // Create activity log
    await ActivityLog.create({
      mover: mover._id,
      action: ActivityAction.ON_MISSION,
      items: mover.items
    });

    return await mover.save();
  }

  /**
   * Ends a mission and unloads all items
   * @param moverId - Mover ID
   * @returns Updated mover
   */
  async endMission(moverId: string): Promise<IMover> {
    const mover = await Mover.findById(moverId);

    if (!mover) {
      throw new Error('Mover not found');
    }

    if (mover.questState !== QuestState.ON_MISSION) {
      throw new Error('Mover is not on a mission');
    }

    // Unload all items
    await Item.updateMany(
      { _id: { $in: mover.items } },
      { isLoaded: false, mover: null }
    );

    // Update mover
    const itemsToLog = [...mover.items];
    mover.items = [];
    mover.currentLoad = 0;
    mover.questState = QuestState.RESTING;
    mover.missionsCompleted += 1;

    // Create activity log
    await ActivityLog.create({
      mover: mover._id,
      action: ActivityAction.RESTING,
      items: itemsToLog
    });

    return await mover.save();
  }

  /**
   * Gets top performing movers by missions completed
   * @returns Array of movers sorted by missions completed (descending)
   */
  async getTopPerformers(): Promise<IMover[]> {
    return await Mover.find()
      .sort({ missionsCompleted: -1 })
      .populate('items');
  }
}