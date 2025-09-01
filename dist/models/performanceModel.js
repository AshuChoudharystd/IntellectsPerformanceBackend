import mongoose from "mongoose";
const performanceSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    points: { type: Number },
    Activities: {
        type: []
    }
});
const Performance = mongoose.model('Performance', performanceSchema);
export default Performance;
//# sourceMappingURL=performanceModel.js.map