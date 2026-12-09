
const chai = require('chai');
const chaiHttp = require('chai-http');
const assert = chai.assert;
const server = require('../server');

chai.use(chaiHttp);

const puzzle =
  '53..7....' +
  '6..195...' +
  '.98....6.' +
  '8...6...3' +
  '4..8.3..1' +
  '7...2...6' +
  '.6....28.' +
  '...419..5' +
  '....8..79';

suite('Functional Tests', () => {

  test('1. Solve a puzzle', (done) => {
    chai.request(server).post('/api/solve').send({ puzzle }).end((err, res) => {
      assert.equal(res.body.solution.length, 81);
      done();
    });
  });

  test('2. Solve without puzzle field', (done) => {
    chai.request(server).post('/api/solve').send({}).end((err, res) => {
      assert.equal(res.body.error, 'Required field missing');
      done();
    });
  });

  test('3. Solve with invalid characters', (done) => {
    chai.request(server).post('/api/solve').send({ puzzle: 'x'.repeat(81) }).end((err, res) => {
      assert.equal(res.body.error, 'Invalid characters in puzzle');
      done();
    });
  });

  test('4. Solve with incorrect puzzle length', (done) => {
    chai.request(server).post('/api/solve').send({ puzzle: '12345' }).end((err, res) => {
      assert.equal(res.body.error, 'Expected puzzle to be 81 characters long');
      done();
    });
  });

  test('5. Solve an unsolvable puzzle', (done) => {
    chai.request(server).post('/api/solve')
      .send({ puzzle: '11.......' + '.........'.repeat(8) })
      .end((err, res) => {
        assert.equal(res.body.error, 'Puzzle cannot be solved');
        done();
      });
  });

  test('6. Check a valid placement', (done) => {
    chai.request(server).post('/api/check')
      .send({ puzzle, coordinate: 'A3', value: '4' })
      .end((err, res) => {
        assert.equal(res.body.valid, true);
        done();
      });
  });

  test('7. Check a row conflict', (done) => {
    chai.request(server).post('/api/check')
      .send({ puzzle, coordinate: 'A3', value: '5' })
      .end((err, res) => {
        assert.equal(res.body.valid, false);
        assert.include(res.body.conflict, 'row');
        done();
      });
  });

  test('8. Check missing fields', (done) => {
    chai.request(server).post('/api/check').send({}).end((err, res) => {
      assert.equal(res.body.error, 'Required field(s) missing');
      done();
    });
  });

  test('9. Check invalid coordinate', (done) => {
    chai.request(server).post('/api/check')
      .send({ puzzle, coordinate: 'J10', value: '1' })
      .end((err, res) => {
        assert.equal(res.body.error, 'Invalid coordinate');
        done();
      });
  });

  test('10. Check invalid value', (done) => {
    chai.request(server).post('/api/check')
      .send({ puzzle, coordinate: 'A3', value: '0' })
      .end((err, res) => {
        assert.equal(res.body.error, 'Invalid value');
        done();
      });
  });

  test('11. Check a column conflict', (done) => {
    chai.request(server).post('/api/check')
      .send({ puzzle, coordinate: 'A3', value: '8' })
      .end((err, res) => {
        assert.equal(res.body.valid, false);
        assert.include(res.body.conflict, 'column');
        done();
      });
  });

  test('12. Check a region conflict', (done) => {
    chai.request(server).post('/api/check')
      .send({ puzzle, coordinate: 'A3', value: '6' })
      .end((err, res) => {
        assert.equal(res.body.valid, false);
        assert.include(res.body.conflict, 'region');
        done();
      });
  });

  test('13. Check puzzle with invalid characters', (done) => {
    chai.request(server).post('/api/check')
      .send({ puzzle: 'x'.repeat(81), coordinate: 'A3', value: '4' })
      .end((err, res) => {
        assert.equal(res.body.error, 'Invalid characters in puzzle');
        done();
      });
  });

  test('14. Check puzzle with incorrect length', (done) => {
    chai.request(server).post('/api/check')
      .send({ puzzle: '12345', coordinate: 'A3', value: '4' })
      .end((err, res) => {
        assert.equal(res.body.error, 'Expected puzzle to be 81 characters long');
        done();
      });
  });

});
