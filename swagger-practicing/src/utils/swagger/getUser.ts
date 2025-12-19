/**
 * @swagger
 * /get-user:
 *   get:
 *     summary: Get user and search by name
 *     tags: [User]
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *           default: ahmed
 *         description: User name
 *     responses:
 *       200:
 *         description: User found successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/Response'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/User'
 *             example:
 *               success: true
 *               statusCode: 200
 *               message: User found successfully
 *               data:
 *                 name: Ahmed
 *                 email: aosdinfoia@gmail.com
 */

/**
 * @swagger
 * /create-user:
 *  post:
 *      summary: Create a new user
 *      tags: [user]
 *      requestBody:
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      required:
 *                          - name
 *                      properties:
 *                          name:
 *                              type: string
 *                              default: user 1
 *                              minLength: 3
 *                              maxLength: 100
 *                          email:
 *                              type: string
 *                              default: asdfoainsdf@gmail.com
 *                              minLength: 3
 *                              maxLength: 100
 *      responses:
 *          200:
 *              description: user created successfully
 *              content:
 *                  application/json:
 *                      schema:
 *                          allOf:
 *                              $ref: '#/components/schemas/Response'
 *                              type: object
 *                              properties:
 *                                  data:
 *                                      $ref: '#/components/schemas/user'
 *                      example:
 *                          success: true
 *                          statusCode: 200
 *                          message: "user created successfully"
 *                          data:
 *                              name: "user 1"
 *                              email: "asdiufbnaiusd@gmail.com"
 */
