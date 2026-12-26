// kinematicsPage.ts
// ======================================================
// Module for Kinematics Page
// ======================================================

import { CartesianPlane } from '../core/CartesianPlane.ts';
import { EuclideanSpace } from '../core/EuclideanSpace.ts';
import * as math from 'mathjs';
import type { Point2D, Point3D } from '../core/types.ts';

export const kinematicsDrawings = {
// ==============================================================================
// svg2_2_1 — Point P(x(t), y(t), z(t)) and its path
// ==============================================================================
    "svg2_2_1": (svg: SVGElement) => {
        // Configure SVG
        svg.setAttribute("viewBox", "0 0 400 400");
        svg.setAttribute("width", "400");
        svg.setAttribute("height", "400");

        // Create Euclidean space
        const space = new EuclideanSpace(svg, [0, 0, 0], 10);
        space.drawAxes();

        // Coordinates of point P and its projections
        const P: Point3D = [6, 9, 15];
        const x: Point3D = [6, 0, 0];
        const y: Point3D = [0, 9, 0];
        const z: Point3D = [0, 0, 15];

        // Draw point P
        space.drawPoint(P, "green");

        // Dashed projection lines
        space.drawSegment(x, [6, 9, 0], { strokeColor: "green", strokeDasharray: "5,5" });
        space.drawSegment([6, 9, 0], P, { strokeColor: "green", strokeDasharray: "5,5" });
        space.drawSegment(y, [6, 9, 0], { strokeColor: "green", strokeDasharray: "5,5" });

        // Labels
        space.drawLabel([6, -0.1, 0], "x", { fill: "green", fontSize: 20 });
        space.drawLabel([0, 9.1, 0.1], "y", { fill: "green", fontSize: 20, corner: "leftbottom" });
        space.drawLabel([0, -0.1, 15], "z", { fill: "green", fontSize: 20 });
        space.drawLabel([6, 10, 16], "P(x(t), y(t), z(t))", { fill: "green", corner: "lefttop" });

        // Draw vectors r(t), xi, yj, zk
        space.drawVector([0, 0, 0], P, "r(t)", { strokeColor: "blue" });
        space.drawVector([0, 0, 0], x, "x", { strokeColor: "blue" });
        space.drawVector([0, 0, 0], y, "y", { strokeColor: "blue" });
        space.drawVector([0, 0, 0], z, "z", { strokeColor: "blue" });

        // Path of motion
        const Points: Point3D[] = [
            [-1, -1, 8],
            [6, 9, 15],
            [5, 28, 18],
            [20, 25, 12]
        ];

        space.drawSmoothPath(Points, "green");
    },

    // ==============================================================================
    // svg2_3_1 — Trajectory r(t) and displacement vector Δr
    // ==============================================================================
    "svg2_3_1": (svg: SVGElement) => {
        // Configure SVG
        svg.setAttribute("viewBox", "0 0 400 400");
        svg.setAttribute("width", "400");
        svg.setAttribute("height", "400");
    
        // Create Euclidean space
        const space = new EuclideanSpace(svg, [0, 0, 0], 10);
        space.drawAxes();
    
        // Parametric trajectory r(t)
        function r(t: number): Point3D {
            const x = 4 - t / 10;
            const y = t * 2;
            const z = 20 - (t * t) / 5;
            return [x, y, z];
        }
    
        // Generate points along the trajectory
        const numberOfPoints = 20;
        const t0 = 0;
        const tf = 10;
        const step = (tf - t0) / (numberOfPoints - 1);
    
        const points: Point3D[] = [];
        for (let i = 0; i < numberOfPoints; i++) {
            const t = t0 + i * step;
            points.push(r(t));
        }
    
        // Displacement vector Δr = r(6) - r(1)
        const deltar = math.subtract(r(6), r(1));
    
        // Draw r(1), r(6), and Δr
        space.drawVectorB([0, 0, 0], r(1), "\\vec{r_1}", 
            { strokeColor: "blue" },
            {scale: 1.2, color: "blue", dx: -20, dy: -22 });
        space.drawVectorB([0, 0, 0], r(6), "\\vec{r_2}", 
            { strokeColor: "blue" },
            { scale: 1.2, color: "blue", dx: -20, dy: -22 });
        space.drawVectorB(r(1), deltar, "\\Delta \\vec{r}", 
            { strokeColor: "green" }, 
            { scale: 1.2, color: "green", dx: -22, dy: 2 });
    
        // Draw the trajectory
        space.drawPath(points, "green");
    }
};