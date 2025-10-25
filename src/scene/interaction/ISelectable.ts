import { Box } from "../../geometry/Box.js";
import { Vec2d } from "../../geometry/Vec2d.js";
export interface ISelectable {
    boundingBox: Box<"world">;
    isSelected: boolean;
    containsPosition(normPosition: Vec2d<"normalized">): boolean;
}