import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline'
import BoltIcon from '@mui/icons-material/Bolt'
import ScheduleIcon from '@mui/icons-material/Schedule'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined'
import InsightsIcon from '@mui/icons-material/Insights'
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch'

const registry: Record<string, React.ComponentType<any>> = {
  check: CheckCircleOutlineIcon,
  bolt: BoltIcon,
  clock: ScheduleIcon,
  growth: TrendingUpIcon,
  shield: ShieldOutlinedIcon,
  insights: InsightsIcon,
  rocket: RocketLaunchIcon,
}

export default function Icon({ name, ...rest }: { name?: string } & Record<string, any>) {
  const Key = (name || '').toLowerCase()
  const Comp = registry[Key] || CheckCircleOutlineIcon
  return <Comp {...rest} />
} 