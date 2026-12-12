import { Sex } from '@prisma/client';
import type { PrismaService } from '../../prisma/prisma.service';
import { UsersService } from './users.service';

describe('UsersService profile updates', () => {
  it('never writes biological sex from older profile clients', async () => {
    const update = jest.fn().mockResolvedValue({ biologicalSex: Sex.FEMALE });
    const service = new UsersService({ user: { update } } as unknown as PrismaService);
    await expect(service.update('user-1', { name: 'Ada', biologicalSex: Sex.MALE, trackCycle: true }))
      .resolves.toMatchObject({ biologicalSex: Sex.FEMALE });
    expect(update.mock.calls[0][0].data).toMatchObject({ name: 'Ada', trackCycle: true });
    expect(update.mock.calls[0][0].data).not.toHaveProperty('biologicalSex');
  });
});
