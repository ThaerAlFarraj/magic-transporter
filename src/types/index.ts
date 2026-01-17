/**
 * Quest state enum for Magic Movers
 */
export enum QuestState {
    RESTING = 'resting',
  LOADING = 'loading',
  ON_MISSION = 'on-mission'
}

/**
 * Activity action types for logging
 */
export enum ActivityAction {
  LOADING = 'loading',
  ON_MISSION = 'on-mission',
  RESTING = 'resting'
}

/**
 * Interface for creating a Magic Mover
 */
export interface CreateMoverDTO {
  name: string;
  weightLimit: number;
}

/**
 * Interface for creating a Magic Item
 */
export interface CreateItemDTO {
  name: string;
  weight: number;
}

/**
 * Interface for loading items onto a mover
 */
export interface LoadItemsDTO {
  itemIds: string[];
}