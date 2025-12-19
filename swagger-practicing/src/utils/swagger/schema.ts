/**
 * @swagger
 * components:
 *  schemas:
 *      User:
 *          type: object
 *          properties:
 *              name:
 *                  type: string
 *              email:
 *                  type: string
 *          example:
 *              name: "Ahmed"
 *              email: "idoanfiosdnfio@gmail.com"
 *      Responses:
 *          type: object
 *          properties:
 *              success:
 *                  type: boolean
 *              statusCode:
 *                  type: number
 *              message:
 *                  type: string
 *              data:
 *                  type: array
 *                  items:
 *                      oneOf:
 *                          - $ref: '#/components/schemas/User'
 *      PaginatedRespones:
 *          type: object
 *          properties:
 *              success:
 *                  type: boolean
 *              statusCode:
 *                  type: number
 *              message:
 *                  type: string
 *              page:
 *                  type: number
 *              totalPages:
 *                  type: number
 *              totalCount:
 *                  type: number
 *              data:
 *                  type: array
 *                  items:
 *                      oneOf:
 *                          - $ref: '#/components/schemas/User'
 */
